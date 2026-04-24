import React from "react";
import type { InvoiceStatus } from "../types";
import styles from "./StatusBadge.module.css";

interface StatusBadgeProps {
  status: InvoiceStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <span className={styles.dot}></span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};
