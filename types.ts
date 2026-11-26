export type TransactionType = "Thu" | "Chi";

export interface Transaction {
  id: number;
  title: string;
  category: string;
  type: TransactionType;
  amount: number;
  date: string;
  note: string;
}