import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useInvoices } from "../context/InvoiceContext";
import { InvoiceForm } from "../components/InvoiceForm";
import { StatusBadge } from "../components/StatusBadge";
import { Modal } from "../components/Modal";
import { Button } from "../components/Button";
import type { Invoice } from "../types";
import { formatDate, formatCurrency } from "../utils/invoiceUtils";
import { ChevronLeft } from "lucide-react";
import styles from "./InvoiceDetailPage.module.css";

export const InvoiceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { invoices, updateInvoice, deleteInvoice, markAsPaid } = useInvoices();
  const [formOpen, setFormOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const invoice = invoices.find((inv) => inv.id === id);

  if (!invoice) {
    return (
      <div className={styles.notFound}>
        <p>Invoice not found.</p>
        <Button variant="primary" onClick={() => navigate("/")}>
          Go Back
        </Button>
      </div>
    );
  }

  const handleDelete = () => {
    deleteInvoice(invoice.id);
    navigate("/");
  };

  const handleMarkAsPaid = () => {
    markAsPaid(invoice.id);
  };

  const handleSave = (updated: Invoice) => {
    updateInvoice(updated.id, updated);
  };

  return (
    <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate("/")}>
        <ChevronLeft size={16} />
        <span>Go back</span>
      </button>

      {/* Status Bar */}
      <div className={styles.statusBar}>
        <div className={styles.statusLeft}>
          <span className={styles.statusLabel}>Status</span>
          <StatusBadge status={invoice.status} />
        </div>
        <div className={styles.actions}>
          {invoice.status !== "paid" && (
            <Button
              variant="secondary"
              onClick={() => setFormOpen(true)}
              id="edit-btn"
            >
              Edit
            </Button>
          )}
          <Button
            variant="danger"
            onClick={() => setDeleteModalOpen(true)}
            id="delete-btn"
          >
            Delete
          </Button>
          {invoice.status === "pending" && (
            <Button
              variant="primary"
              onClick={handleMarkAsPaid}
              id="mark-paid-btn"
            >
              Mark as Paid
            </Button>
          )}
          {invoice.status === "draft" && (
            <Button
              variant="primary"
              onClick={() => {
                updateInvoice(invoice.id, { status: "pending" });
              }}
              id="send-btn"
            >
              Send Invoice
            </Button>
          )}
        </div>
      </div>

      {/* Invoice Details */}
      <div className={styles.card}>
        <div className={styles.topRow}>
          <div>
            <h2 className={styles.invoiceId}>
              <span className={styles.hash}>#</span>
              {invoice.id}
            </h2>
            <p className={styles.description}>{invoice.description}</p>
          </div>
          <address className={styles.senderAddress}>
            <span>{invoice.senderAddress.street}</span>
            <span>{invoice.senderAddress.city}</span>
            <span>{invoice.senderAddress.postCode}</span>
            <span>{invoice.senderAddress.country}</span>
          </address>
        </div>

        <div className={styles.metaGrid}>
          <div className={styles.metaBlock}>
            <p className={styles.metaLabel}>Invoice Date</p>
            <p className={styles.metaValue}>{formatDate(invoice.createdAt)}</p>
          </div>
          <div className={styles.metaBlock}>
            <p className={styles.metaLabel}>Bill To</p>
            <p className={styles.metaValue}>{invoice.clientName}</p>
            <address className={styles.clientAddress}>
              <span>{invoice.clientAddress.street}</span>
              <span>{invoice.clientAddress.city}</span>
              <span>{invoice.clientAddress.postCode}</span>
              <span>{invoice.clientAddress.country}</span>
            </address>
          </div>
          <div className={styles.metaBlock}>
            <p className={styles.metaLabel}>Payment Due</p>
            <p className={styles.metaValue}>{formatDate(invoice.paymentDue)}</p>
          </div>
          <div className={styles.metaBlock}>
            <p className={styles.metaLabel}>Sent To</p>
            <p className={styles.metaValue}>{invoice.clientEmail}</p>
          </div>
        </div>

        {/* Items Table */}
        <div className={styles.itemsTable}>
          <div className={styles.tableHeader}>
            <span>Item Name</span>
            <span className={styles.centerCol}>QTY.</span>
            <span className={styles.rightCol}>Price</span>
            <span className={styles.rightCol}>Total</span>
          </div>
          {invoice.items.map((item, index) => (
            <div key={index} className={styles.tableRow}>
              <span className={styles.itemName}>{item.name}</span>
              <span className={styles.centerCol}>{item.quantity}</span>
              <span className={styles.rightCol}>
                {formatCurrency(item.price)}
              </span>
              <span className={`${styles.rightCol} ${styles.itemTotal}`}>
                {formatCurrency(item.total)}
              </span>
            </div>
          ))}
          <div className={styles.tableFooter}>
            <span>Amount Due</span>
            <span className={styles.grandTotal}>
              {formatCurrency(invoice.total)}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className={styles.mobileActions}>
        {invoice.status !== "paid" && (
          <Button variant="secondary" onClick={() => setFormOpen(true)}>
            Edit
          </Button>
        )}
        <Button variant="danger" onClick={() => setDeleteModalOpen(true)}>
          Delete
        </Button>
        {invoice.status === "pending" && (
          <Button variant="primary" onClick={handleMarkAsPaid}>
            Mark as Paid
          </Button>
        )}
        {invoice.status === "draft" && (
          <Button
            variant="primary"
            onClick={() => updateInvoice(invoice.id, { status: "pending" })}
          >
            Send Invoice
          </Button>
        )}
      </div>

      <InvoiceForm
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        editingInvoice={invoice}
      />

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
        invoiceId={invoice.id}
      />
    </div>
  );
};
