import { Transaction, MonthlySummary, CategorySummary, FilterState } from '../types';

export function filterTransactions(transactions: Transaction[], filters: FilterState): Transaction[] {
  return transactions.filter((tx) => {
    // Owner filter
    if (filters.owner === 'shelly' && !tx.accountOwner.includes('שלי')) return false;
    if (filters.owner === 'avi' && !tx.accountOwner.includes('אבי')) return false;
    if (filters.owner === 'joint' && !tx.accountOwner.includes('משותף')) return false;

    // Direction filter
    if (filters.direction === 'expense' && tx.direction !== 'חיוב') return false;
    if (filters.direction === 'income' && tx.direction !== 'זיכוי') return false;

    // Fixed / Variable filter
    if (filters.fixed === 'fixed' && !tx.isFixed) return false;
    if (filters.fixed === 'variable' && tx.isFixed) return false;

    // Month filter
    if (filters.selectedMonth !== 'all' && tx.budgetMonth !== filters.selectedMonth) return false;

    // Category filter
    if (filters.category !== 'all' && tx.category !== filters.category) return false;

    // SubCategory filter
    if (filters.subCategory !== 'all' && tx.subCategory !== filters.subCategory) return false;

    // Unclassified only
    if (filters.onlyUnclassified && tx.category !== 'לסיווג ידני') return false;

    // Search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const match =
        tx.merchant.toLowerCase().includes(q) ||
        tx.description.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.subCategory.toLowerCase().includes(q) ||
        tx.sourceType.toLowerCase().includes(q) ||
        (tx.last4Digits && tx.last4Digits.includes(q)) ||
        tx.amount.toString().includes(q);
      if (!match) return false;
    }

    return true;
  });
}

export function calculateMonthlySummaries(transactions: Transaction[]): MonthlySummary[] {
  const map: { [month: string]: MonthlySummary } = {};

  transactions.forEach((tx) => {
    const m = tx.budgetMonth || tx.date.substring(0, 7);
    if (!map[m]) {
      map[m] = {
        month: m,
        income: 0,
        expense: 0,
        net: 0,
        shellyExpense: 0,
        aviExpense: 0,
        jointExpense: 0,
        fixedExpense: 0,
        variableExpense: 0,
        txCount: 0,
      };
    }

    map[m].txCount += 1;

    if (tx.direction === 'זיכוי') {
      map[m].income += tx.amount;
    } else {
      map[m].expense += tx.amount;
      if (tx.isFixed) {
        map[m].fixedExpense += tx.amount;
      } else {
        map[m].variableExpense += tx.amount;
      }

      if (tx.accountOwner.includes('שלי')) {
        map[m].shellyExpense += tx.amount;
      } else if (tx.accountOwner.includes('אבי')) {
        map[m].aviExpense += tx.amount;
      } else {
        map[m].jointExpense += tx.amount;
      }
    }
  });

  const sortedMonths = Object.keys(map).sort();
  return sortedMonths.map((m) => {
    map[m].net = map[m].income - map[m].expense;
    return map[m];
  });
}

export function calculateCategorySummaries(transactions: Transaction[]): CategorySummary[] {
  const expenseTxs = transactions.filter((t) => t.direction === 'חיוב');
  const totalExpense = expenseTxs.reduce((sum, t) => sum + t.amount, 0) || 1;

  const map: { [cat: string]: CategorySummary } = {};

  expenseTxs.forEach((tx) => {
    const cat = tx.category || 'לסיווג ידני';
    if (!map[cat]) {
      map[cat] = {
        name: cat,
        total: 0,
        count: 0,
        percentage: 0,
        shellyAmount: 0,
        aviAmount: 0,
        jointAmount: 0,
        subCategories: {},
      };
    }

    map[cat].total += tx.amount;
    map[cat].count += 1;

    if (tx.accountOwner.includes('שלי')) {
      map[cat].shellyAmount += tx.amount;
    } else if (tx.accountOwner.includes('אבי')) {
      map[cat].aviAmount += tx.amount;
    } else {
      map[cat].jointAmount += tx.amount;
    }

    const sub = tx.subCategory || 'ללא תת-קטגוריה';
    map[cat].subCategories[sub] = (map[cat].subCategories[sub] || 0) + tx.amount;
  });

  return Object.values(map)
    .map((c) => ({
      ...c,
      percentage: Math.round((c.total / totalExpense) * 1000) / 10,
    }))
    .sort((a, b) => b.total - a.total);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('he-IL', {
    maximumFractionDigits: 1,
  }).format(amount);
}
