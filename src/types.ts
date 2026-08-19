export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  budgetMonth: string; // YYYY-MM
  sourceFile: string;
  sourceLine: string | number;
  sourceType: string; // e.g. "אשראי שלי", "אשראי אבי", "עו״ש משותף"
  accountOwner: string; // "שלי יוניצמן" | "אבי אברהם יוניצמן" | "משותף"
  last4Digits?: string; // "3479", "0732", "3573", "8564", "2016", etc.
  merchant: string;
  description: string;
  amount: number;
  direction: 'חיוב' | 'זיכוי'; // Expense / Income
  category: string;
  subCategory: string;
  isFixed: boolean; // 'כן' or boolean
  dedupStatus?: string;
  confidence?: string;
}

export type FilterOwner = 'all' | 'shelly' | 'avi' | 'joint';
export type FilterDirection = 'all' | 'expense' | 'income' | 'investment';
export type FilterFixed = 'all' | 'fixed' | 'variable';

export interface FilterState {
  owner: FilterOwner;
  direction: FilterDirection;
  fixed: FilterFixed;
  selectedMonth: string; // 'all' or 'YYYY-MM'
  category: string; // 'all' or specific
  subCategory: string; // 'all' or specific
  searchQuery: string;
  minAmount?: number;
  maxAmount?: number;
  onlyUnclassified: boolean;
}

export interface MonthlySummary {
  month: string;
  income: number; // כל הזיכויים
  totalExpense: number; // סך כל החיובים (הוצאות שוטפות + השקעות)
  livingExpense: number; // הוצאות שוטפות ומחיה (חיובים ללא השקעות)
  investments: number; // השקעות (חיובים בקטגוריית השקעות)
  net: number; // income - totalExpense (עודף נטו סופי)
  netBeforeInvestments: number; // income - livingExpense (עודף לפני השקעות)
  shellyLivingExpense: number;
  aviLivingExpense: number;
  jointLivingExpense: number;
  shellyTotalExpense: number;
  aviTotalExpense: number;
  jointTotalExpense: number;
  fixedExpense: number;
  variableExpense: number;
  txCount: number;
}

export interface CategorySummary {
  name: string;
  total: number;
  count: number;
  percentage: number;
  shellyAmount: number;
  aviAmount: number;
  jointAmount: number;
  subCategories: { [sub: string]: number };
}
