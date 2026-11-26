export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  paymentMethod: string;
  notes: string;
}

export interface FilterState {
  search: string;
  category: string;
  type: '' | TransactionType;
  minAmount: string;
  maxAmount: string;
  startDate: string;
  endDate: string;
}

export type Theme = 'light' | 'dark';
