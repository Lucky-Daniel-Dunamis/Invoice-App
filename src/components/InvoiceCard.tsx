import type { Invoice } from "../types";
import { StatusBadge } from "./StatusBadge";
import { formatDate, formatCurrency } from "../utils/invoiceUtils";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import styles from "./InvoiceCard.module.css";

interface InvoiceCardProps {
  invoice: Invoice;
}

export const InvoiceCard: React.FC<InvoiceCardProps> = ({ invoice }) => {
  const navigate = useNavigate();

  return (
    <li
      className={styles.card}
      onClick={() => navigate(`/invoices/${invoice.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ")
          navigate(`/invoices/${invoice.id}`);
      }}
      aria-label={`View invoice ${invoice.id}`}
    >
      <span className={styles.id}>
        <span className={styles.hash}>#</span>
        {invoice.id}
      </span>
      <span className={styles.dueDate}>
        Due {formatDate(invoice.paymentDue)}
      </span>
      <span className={styles.client}>{invoice.clientName}</span>
      <span className={styles.amount}>{formatCurrency(invoice.total)}</span>
      <StatusBadge status={invoice.status} />
      <ChevronRight size={10} className={styles.arrow} />
    </li>
  );
};
