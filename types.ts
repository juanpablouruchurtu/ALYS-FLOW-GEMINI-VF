
export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum CategoryGroup {
  PROFESSIONAL = 'PROFESSIONAL',
  PERSONAL = 'PERSONAL'
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  group: CategoryGroup;
}

export interface Transaction {
  id: string;
  amount: number;
  concept: string;
  date: string; // ISO string
  type: TransactionType;
  categoryId: string;
}

export interface Goals {
  income: number;
  savings: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  companyName: string;
}

export type View = 'dashboard' | 'transactions' | 'categories' | 'profile';
