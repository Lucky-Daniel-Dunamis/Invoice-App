import type { Invoice } from "../types";
import { format, addDays } from "date-fns";

export const generateId = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nums = "0123456789";
  let id = "";
  for (let i = 0; i < 2; i++)
    id += chars[Math.floor(Math.random() * chars.length)];
  for (let i = 0; i < 4; i++)
    id += nums[Math.floor(Math.random() * nums.length)];
  return id;
};

export const formatDate = (dateStr: string): string => {
  if (!dateStr) return "";
  try {
    return format(new Date(dateStr), "dd MMM yyyy");
  } catch {
    return dateStr;
  }
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
  }).format(amount);
};

export const calculatePaymentDue = (
  createdAt: string,
  paymentTerms: number,
): string => {
  try {
    return format(addDays(new Date(createdAt), paymentTerms), "yyyy-MM-dd");
  } catch {
    return createdAt;
  }
};

export const createEmptyInvoice = (): Omit<Invoice, "id"> => ({
  createdAt: format(new Date(), "yyyy-MM-dd"),
  paymentDue: format(addDays(new Date(), 30), "yyyy-MM-dd"),
  description: "",
  paymentTerms: 30,
  clientName: "",
  clientEmail: "",
  status: "draft",
  senderAddress: { street: "", city: "", postCode: "", country: "" },
  clientAddress: { street: "", city: "", postCode: "", country: "" },
  items: [],
  total: 0,
});
