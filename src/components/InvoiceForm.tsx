import React, { useState, useEffect } from "react";
import type { Invoice, InvoiceItem, Address, InvoiceStatus } from "../types";
import {
  generateId,
  calculatePaymentDue,
  createEmptyInvoice,
} from "../utils/invoiceUtils";
import { Button } from "./Button";
import { Plus, Trash2, ChevronLeft } from "lucide-react";
import styles from "./InvoiceForm.module.css";

interface InvoiceFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (invoice: Invoice) => void;
  editingInvoice?: Invoice | null;
}

interface FormErrors {
  [key: string]: string;
}

const emptyItem: InvoiceItem = { name: "", quantity: 1, price: 0, total: 0 };

export const InvoiceForm: React.FC<InvoiceFormProps> = ({
  isOpen,
  onClose,
  onSave,
  editingInvoice,
}) => {
  const [form, setForm] = useState<Omit<Invoice, "id">>(createEmptyInvoice());
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (editingInvoice) {
      const { id, ...rest } = editingInvoice;
      setForm(rest);
    } else {
      setForm(createEmptyInvoice());
    }
    setErrors({});
  }, [editingInvoice, isOpen]);

  const updateSenderAddress = (field: keyof Address, value: string) => {
    setForm((prev) => ({
      ...prev,
      senderAddress: { ...prev.senderAddress, [field]: value },
    }));
  };

  const updateClientAddress = (field: keyof Address, value: string) => {
    setForm((prev) => ({
      ...prev,
      clientAddress: { ...prev.clientAddress, [field]: value },
    }));
  };

  const updateItem = (
    index: number,
    field: keyof InvoiceItem,
    value: string | number,
  ) => {
    const items = [...form.items];
    const item = { ...items[index], [field]: value };
    if (field === "quantity" || field === "price") {
      item.total = Number(item.quantity) * Number(item.price);
    }
    items[index] = item;
    const total = items.reduce((sum, i) => sum + i.total, 0);
    setForm((prev) => ({ ...prev, items, total }));
  };

  const addItem = () => {
    setForm((prev) => ({ ...prev, items: [...prev.items, { ...emptyItem }] }));
  };

  const removeItem = (index: number) => {
    const items = form.items.filter((_, i) => i !== index);
    const total = items.reduce((sum, i) => sum + i.total, 0);
    setForm((prev) => ({ ...prev, items, total }));
  };

  const validate = (status: InvoiceStatus): FormErrors => {
    if (status === "draft") return {};
    const errs: FormErrors = {};
    if (!form.senderAddress.street.trim()) errs["senderStreet"] = "Required";
    if (!form.senderAddress.city.trim()) errs["senderCity"] = "Required";
    if (!form.senderAddress.postCode.trim())
      errs["senderPostCode"] = "Required";
    if (!form.senderAddress.country.trim()) errs["senderCountry"] = "Required";
    if (!form.clientName.trim())
      errs["clientName"] = "Client's name is required";
    if (!form.clientEmail.trim()) {
      errs["clientEmail"] = "Client's email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.clientEmail)) {
      errs["clientEmail"] = "Invalid email format";
    }
    if (!form.clientAddress.street.trim()) errs["clientStreet"] = "Required";
    if (!form.clientAddress.city.trim()) errs["clientCity"] = "Required";
    if (!form.clientAddress.postCode.trim())
      errs["clientPostCode"] = "Required";
    if (!form.clientAddress.country.trim()) errs["clientCountry"] = "Required";
    if (!form.description.trim()) errs["description"] = "Required";
    if (form.items.length === 0)
      errs["items"] = "At least one item is required";
    form.items.forEach((item, i) => {
      if (!item.name.trim()) errs[`item_${i}_name`] = "Required";
      if (item.quantity <= 0) errs[`item_${i}_quantity`] = "Must be > 0";
      if (item.price < 0) errs[`item_${i}_price`] = "Must be >= 0";
    });
    return errs;
  };

  const handleSave = (status: InvoiceStatus) => {
    const validationErrors = validate(status);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const paymentDue = calculatePaymentDue(form.createdAt, form.paymentTerms);
    const invoice: Invoice = {
      id: editingInvoice?.id || generateId(),
      ...form,
      paymentDue,
      status,
    };
    onSave(invoice);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label={editingInvoice ? "Edit Invoice" : "New Invoice"}
      >
        <div className={styles.header}>
          <button
            onClick={onClose}
            className={styles.backBtn}
            aria-label="Close form"
          >
            <ChevronLeft size={16} />
            <span>Go back</span>
          </button>
          <h2 className={styles.title}>
            {editingInvoice ? `Edit #${editingInvoice.id}` : "New Invoice"}
          </h2>
        </div>

        <div className={styles.body}>
          {/* Bill From */}
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Bill From</legend>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="senderStreet">Street Address</label>
              <input
                id="senderStreet"
                value={form.senderAddress.street}
                onChange={(e) => updateSenderAddress("street", e.target.value)}
                className={errors.senderStreet ? styles.inputError : ""}
              />
              {errors.senderStreet && (
                <span className={styles.error}>{errors.senderStreet}</span>
              )}
            </div>
            <div className={styles.threeCol}>
              <div className={styles.field}>
                <label htmlFor="senderCity">City</label>
                <input
                  id="senderCity"
                  value={form.senderAddress.city}
                  onChange={(e) => updateSenderAddress("city", e.target.value)}
                  className={errors.senderCity ? styles.inputError : ""}
                />
                {errors.senderCity && (
                  <span className={styles.error}>{errors.senderCity}</span>
                )}
              </div>
              <div className={styles.field}>
                <label htmlFor="senderPostCode">Post Code</label>
                <input
                  id="senderPostCode"
                  value={form.senderAddress.postCode}
                  onChange={(e) =>
                    updateSenderAddress("postCode", e.target.value)
                  }
                  className={errors.senderPostCode ? styles.inputError : ""}
                />
                {errors.senderPostCode && (
                  <span className={styles.error}>{errors.senderPostCode}</span>
                )}
              </div>
              <div className={styles.field}>
                <label htmlFor="senderCountry">Country</label>
                <input
                  id="senderCountry"
                  value={form.senderAddress.country}
                  onChange={(e) =>
                    updateSenderAddress("country", e.target.value)
                  }
                  className={errors.senderCountry ? styles.inputError : ""}
                />
                {errors.senderCountry && (
                  <span className={styles.error}>{errors.senderCountry}</span>
                )}
              </div>
            </div>
          </fieldset>

          {/* Bill To */}
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Bill To</legend>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="clientName">Client's Name</label>
              <input
                id="clientName"
                value={form.clientName}
                onChange={(e) =>
                  setForm((p) => ({ ...p, clientName: e.target.value }))
                }
                className={errors.clientName ? styles.inputError : ""}
              />
              {errors.clientName && (
                <span className={styles.error}>{errors.clientName}</span>
              )}
            </div>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="clientEmail">Client's Email</label>
              <input
                id="clientEmail"
                type="email"
                value={form.clientEmail}
                onChange={(e) =>
                  setForm((p) => ({ ...p, clientEmail: e.target.value }))
                }
                className={errors.clientEmail ? styles.inputError : ""}
                placeholder="e.g. email@example.com"
              />
              {errors.clientEmail && (
                <span className={styles.error}>{errors.clientEmail}</span>
              )}
            </div>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="clientStreet">Street Address</label>
              <input
                id="clientStreet"
                value={form.clientAddress.street}
                onChange={(e) => updateClientAddress("street", e.target.value)}
                className={errors.clientStreet ? styles.inputError : ""}
              />
              {errors.clientStreet && (
                <span className={styles.error}>{errors.clientStreet}</span>
              )}
            </div>
            <div className={styles.threeCol}>
              <div className={styles.field}>
                <label htmlFor="clientCity">City</label>
                <input
                  id="clientCity"
                  value={form.clientAddress.city}
                  onChange={(e) => updateClientAddress("city", e.target.value)}
                  className={errors.clientCity ? styles.inputError : ""}
                />
                {errors.clientCity && (
                  <span className={styles.error}>{errors.clientCity}</span>
                )}
              </div>
              <div className={styles.field}>
                <label htmlFor="clientPostCode">Post Code</label>
                <input
                  id="clientPostCode"
                  value={form.clientAddress.postCode}
                  onChange={(e) =>
                    updateClientAddress("postCode", e.target.value)
                  }
                  className={errors.clientPostCode ? styles.inputError : ""}
                />
                {errors.clientPostCode && (
                  <span className={styles.error}>{errors.clientPostCode}</span>
                )}
              </div>
              <div className={styles.field}>
                <label htmlFor="clientCountry">Country</label>
                <input
                  id="clientCountry"
                  value={form.clientAddress.country}
                  onChange={(e) =>
                    updateClientAddress("country", e.target.value)
                  }
                  className={errors.clientCountry ? styles.inputError : ""}
                />
                {errors.clientCountry && (
                  <span className={styles.error}>{errors.clientCountry}</span>
                )}
              </div>
            </div>
          </fieldset>

          {/* Invoice Details */}
          <fieldset className={styles.fieldset}>
            <legend className={styles.legendHidden}>Invoice Details</legend>
            <div className={styles.twoCol}>
              <div className={styles.field}>
                <label htmlFor="invoiceDate">Invoice Date</label>
                <input
                  id="invoiceDate"
                  type="date"
                  value={form.createdAt}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, createdAt: e.target.value }))
                  }
                  disabled={!!editingInvoice}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="paymentTerms">Payment Terms</label>
                <select
                  id="paymentTerms"
                  value={form.paymentTerms}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      paymentTerms: Number(e.target.value),
                    }))
                  }
                >
                  <option value={1}>Net 1 Day</option>
                  <option value={7}>Net 7 Days</option>
                  <option value={14}>Net 14 Days</option>
                  <option value={30}>Net 30 Days</option>
                </select>
              </div>
            </div>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="description">Project Description</label>
              <input
                id="description"
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                placeholder="e.g. Graphic Design Service"
                className={errors.description ? styles.inputError : ""}
              />
              {errors.description && (
                <span className={styles.error}>{errors.description}</span>
              )}
            </div>
          </fieldset>

          {/* Item List */}
          <div className={styles.itemsSection}>
            <h3 className={styles.itemsTitle}>Item List</h3>
            {errors.items && (
              <span className={styles.error}>{errors.items}</span>
            )}
            {form.items.length > 0 && (
              <div className={styles.itemsHeader}>
                <span>Item Name</span>
                <span>Qty.</span>
                <span>Price</span>
                <span>Total</span>
                <span></span>
              </div>
            )}
            {form.items.map((item, index) => (
              <div key={index} className={styles.itemRow}>
                <div className={styles.field}>
                  {index === 0 && (
                    <label
                      className={styles.srOnly}
                      htmlFor={`item-name-${index}`}
                    >
                      Item Name
                    </label>
                  )}
                  <input
                    id={`item-name-${index}`}
                    value={item.name}
                    onChange={(e) => updateItem(index, "name", e.target.value)}
                    placeholder="Item name"
                    className={
                      errors[`item_${index}_name`] ? styles.inputError : ""
                    }
                  />
                  {errors[`item_${index}_name`] && (
                    <span className={styles.error}>
                      {errors[`item_${index}_name`]}
                    </span>
                  )}
                </div>
                <div className={styles.field}>
                  {index === 0 && (
                    <label
                      className={styles.srOnly}
                      htmlFor={`item-qty-${index}`}
                    >
                      Quantity
                    </label>
                  )}
                  <input
                    id={`item-qty-${index}`}
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(index, "quantity", Number(e.target.value))
                    }
                    className={
                      errors[`item_${index}_quantity`] ? styles.inputError : ""
                    }
                  />
                </div>
                <div className={styles.field}>
                  {index === 0 && (
                    <label
                      className={styles.srOnly}
                      htmlFor={`item-price-${index}`}
                    >
                      Price
                    </label>
                  )}
                  <input
                    id={`item-price-${index}`}
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={(e) =>
                      updateItem(index, "price", Number(e.target.value))
                    }
                    className={
                      errors[`item_${index}_price`] ? styles.inputError : ""
                    }
                  />
                </div>
                <div className={styles.itemTotal}>
                  <span>{item.total.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => removeItem(index)}
                  className={styles.removeBtn}
                  aria-label={`Remove item ${item.name || index + 1}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button onClick={addItem} className={styles.addItemBtn}>
              <Plus size={15} /> Add New Item
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className={styles.footer}>
          {!editingInvoice ? (
            <>
              <Button variant="secondary" onClick={onClose}>
                Discard
              </Button>
              <Button variant="draft" onClick={() => handleSave("draft")}>
                Save as Draft
              </Button>
              <Button variant="primary" onClick={() => handleSave("pending")}>
                Save &amp; Send
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={() =>
                  handleSave(
                    editingInvoice.status === "draft"
                      ? "draft"
                      : editingInvoice.status,
                  )
                }
              >
                Save Changes
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
