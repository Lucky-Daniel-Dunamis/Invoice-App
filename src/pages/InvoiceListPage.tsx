import React, { useState } from "react";
import { useInvoices } from "../context/InvoiceContext";
import { InvoiceCard } from "../components/InvoiceCard";
import { InvoiceForm } from "../components/InvoiceForm";
import { Button } from "../components/Button";
import type { Invoice, InvoiceStatus } from "../types";
import { Plus, ChevronDown } from "lucide-react";
import styles from "./InvoiceListPage.module.css";

const ALL_STATUSES: InvoiceStatus[] = ["draft", "pending", "paid"];

export const InvoiceListPage: React.FC = () => {
  const { invoices, addInvoice, updateInvoice } = useInvoices();
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<InvoiceStatus[]>([]);
  const [formOpen, setFormOpen] = useState(false);

  const toggleFilter = (status: InvoiceStatus) => {
    setSelectedFilters((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status],
    );
  };

  const filteredInvoices =
    selectedFilters.length === 0
      ? invoices
      : invoices.filter((inv) => selectedFilters.includes(inv.status));

  const handleSave = (invoice: Invoice) => {
    if (invoices.find((i) => i.id === invoice.id)) {
      updateInvoice(invoice.id, invoice);
    } else {
      addInvoice(invoice);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <h1>Invoices</h1>
          <p className={styles.count}>
            {filteredInvoices.length === 0
              ? "No invoices"
              : `${filteredInvoices.length} invoice${filteredInvoices.length !== 1 ? "s" : ""}`}
          </p>
        </div>

        <div className={styles.controls}>
          {/* Filter Dropdown */}
          <div className={styles.filterWrapper}>
            <button
              className={styles.filterBtn}
              onClick={() => setFilterOpen((p) => !p)}
              aria-haspopup="listbox"
              aria-expanded={filterOpen}
              id="filter-btn"
            >
              <span>
                Filter<span className={styles.filterLong}> by status</span>
              </span>
              <ChevronDown
                size={11}
                className={filterOpen ? styles.chevronUp : ""}
              />
            </button>
            {filterOpen && (
              <div
                className={styles.filterDropdown}
                role="listbox"
                aria-labelledby="filter-btn"
              >
                {ALL_STATUSES.map((status) => (
                  <label
                    key={status}
                    className={styles.filterOption}
                    role="option"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFilters.includes(status)}
                      onChange={() => toggleFilter(status)}
                    />
                    <span className={styles.checkmark}></span>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </label>
                ))}
              </div>
            )}
          </div>

          <Button
            variant="primary"
            onClick={() => setFormOpen(true)}
            id="new-invoice-btn"
          >
            <span className={styles.plusIcon}>
              <Plus size={11} />
            </span>
            New<span className={styles.newLong}> Invoice</span>
          </Button>
        </div>
      </header>

      {filteredInvoices.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIllustration}>
            <svg
              width="242"
              height="200"
              viewBox="0 0 242 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse
                cx="121"
                cy="187.5"
                rx="121"
                ry="12.5"
                fill="var(--border-color)"
                fillOpacity="0.5"
              />
              <rect
                x="31"
                y="20"
                width="180"
                height="160"
                rx="8"
                fill="var(--surface-color)"
              />
              <rect
                x="31"
                y="20"
                width="180"
                height="160"
                rx="8"
                stroke="var(--border-color)"
                strokeWidth="2"
              />
              <circle
                cx="121"
                cy="85"
                r="40"
                fill="var(--primary)"
                fillOpacity="0.1"
              />
              <path
                d="M121 65V85M121 85L108 72M121 85L134 72"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="71"
                y="135"
                width="100"
                height="8"
                rx="4"
                fill="var(--border-color)"
              />
              <rect
                x="91"
                y="151"
                width="60"
                height="6"
                rx="3"
                fill="var(--border-color)"
                fillOpacity="0.5"
              />
            </svg>
          </div>
          <h2 className={styles.emptyTitle}>There is nothing here</h2>
          <p className={styles.emptySubtitle}>
            Create an invoice by clicking the <strong>New Invoice</strong>{" "}
            button and get started
          </p>
        </div>
      ) : (
        <ul className={styles.list} aria-label="Invoice list">
          {filteredInvoices.map((invoice) => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))}
        </ul>
      )}

      <InvoiceForm
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};
