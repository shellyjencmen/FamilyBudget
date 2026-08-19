import React, { useState, useMemo } from 'react';
import { Transaction, FilterState, FilterOwner, FilterDirection, FilterFixed } from '../types';
import { formatCurrency } from '../utils/financeCalculations';
import {
  Search,
  Download,
  Filter,
  ArrowUpDown,
  Tag,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface TransactionsTableProps {
  transactions: Transaction[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  availableCategories: string[];
  availableMonths: string[];
  isPrivacyMode: boolean;
  onUpdateCategory: (txId: string, newCategory: string, newSubCategory?: string) => void;
}

const COMMON_CATEGORIES = [
  'מזון וסופר',
  'מסעדות',
  'תחבורה ורכב',
  'קניות',
  'בריאות',
  'חינוך',
  'דיור',
  'השקעות',
  'ביטוח',
  'חשבונות ותשתיות',
  'פנאי ובידור',
  'מנויים ודיגיטל',
  'עמלות ובנקאות',
  'העברות ומשיכות מזומן',
  'משכורת',
  'החזרים',
  'פנסיה/קצבה',
  'אחר',
  'לסיווג ידני',
];

export const TransactionsTable: React.FC<TransactionsTableProps> = ({
  transactions,
  filters,
  setFilters,
  availableCategories,
  availableMonths,
  isPrivacyMode,
  onUpdateCategory,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<'date' | 'amount' | 'merchant'>('date');
  const [sortAsc, setSortAsc] = useState(false);
  const [editingTxId, setEditingTxId] = useState<string | null>(null);

  const pageSize = 20;

  // Sorting
  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      let cmp = 0;
      if (sortField === 'date') cmp = a.date.localeCompare(b.date);
      else if (sortField === 'amount') cmp = a.amount - b.amount;
      else if (sortField === 'merchant') cmp = a.merchant.localeCompare(b.merchant);
      return sortAsc ? cmp : -cmp;
    });
  }, [transactions, sortField, sortAsc]);

  const totalPages = Math.ceil(sortedTransactions.length / pageSize) || 1;
  const paginatedTxs = sortedTransactions.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSort = (field: 'date' | 'amount' | 'merchant') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const exportToCsv = () => {
    const headers = ['תאריך', 'חודש תקציבי', 'בעל חשבון', 'בית עסק', 'תיאור', 'סכום', 'כיוון', 'קטגוריה', 'תת-קטגוריה', 'קבוע'];
    const rows = sortedTransactions.map((t) => [
      t.date,
      t.budgetMonth,
      t.accountOwner,
      `"${t.merchant.replace(/"/g, '""')}"`,
      `"${t.description.replace(/"/g, '""')}"`,
      t.amount,
      t.direction,
      t.category,
      t.subCategory,
      t.isFixed ? 'כן' : 'לא',
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `financial_transactions_filtered.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const mask = (val: string) => (isPrivacyMode ? '•••• ₪' : val);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
      {/* Search & Filter Header Bar */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/50 space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="חיפוש בית עסק, תיאור, סכום..."
              value={filters.searchQuery}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, searchQuery: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full pl-3 pr-9 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-2xs"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end flex-wrap">
            <button
              onClick={() => {
                setFilters((prev) => ({ ...prev, onlyUnclassified: !prev.onlyUnclassified }));
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
                filters.onlyUnclassified
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-amber-600" />
              <span>לסיווג ידני בלבד</span>
            </button>

            <button
              onClick={exportToCsv}
              className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-2xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>ייצוא CSV ({sortedTransactions.length})</span>
            </button>
          </div>
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 pt-1">
          {/* Owner filter */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-0.5">בעל חשבון</label>
            <select
              value={filters.owner}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, owner: e.target.value as FilterOwner }));
                setCurrentPage(1);
              }}
              className="w-full text-xs bg-white border border-slate-200 rounded-md p-1.5 text-slate-800"
            >
              <option value="all">הכל (שלי + אבי + משותף)</option>
              <option value="shelly">שלי יוניצמן</option>
              <option value="avi">אבי אברהם יוניצמן</option>
              <option value="joint">עו״ש משותף</option>
            </select>
          </div>

          {/* Month filter */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-0.5">חודש תקציבי</label>
            <select
              value={filters.selectedMonth}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, selectedMonth: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full text-xs bg-white border border-slate-200 rounded-md p-1.5 text-slate-800"
            >
              <option value="all">כל החודשים</option>
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Category filter */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-0.5">קטגוריה</label>
            <select
              value={filters.category}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, category: e.target.value, subCategory: 'all' }));
                setCurrentPage(1);
              }}
              className="w-full text-xs bg-white border border-slate-200 rounded-md p-1.5 text-slate-800"
            >
              <option value="all">כל הקטגוריות</option>
              {availableCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Direction / Stream filter */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-0.5">סוג תזרים</label>
            <select
              value={filters.direction}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, direction: e.target.value as FilterDirection }));
                setCurrentPage(1);
              }}
              className="w-full text-xs bg-white border border-slate-200 rounded-md p-1.5 text-slate-800"
            >
              <option value="all">הכל (הכנסות, הוצאות והשקעות)</option>
              <option value="expense">הוצאות שוטפות בלבד</option>
              <option value="investment">השקעות וחיסכון (אקסלנס)</option>
              <option value="income">הכנסות בלבד</option>
            </select>
          </div>

          {/* Fixed / Variable */}
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-0.5">סוג הוצאה</label>
            <select
              value={filters.fixed}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, fixed: e.target.value as FilterFixed }));
                setCurrentPage(1);
              }}
              className="w-full text-xs bg-white border border-slate-200 rounded-md p-1.5 text-slate-800"
            >
              <option value="all">קבוע ומשתנה</option>
              <option value="fixed">הוצאות קבועות / הו״ק</option>
              <option value="variable">הוצאות משתנות</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-100/80 text-slate-600 text-xs font-semibold border-b border-slate-200">
              <th className="p-3 cursor-pointer hover:text-slate-900" onClick={() => toggleSort('date')}>
                <div className="flex items-center gap-1">
                  <span>תאריך</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="p-3">בעל חשבון</th>
              <th className="p-3 cursor-pointer hover:text-slate-900" onClick={() => toggleSort('merchant')}>
                <div className="flex items-center gap-1">
                  <span>בית עסק / מקור</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="p-3">קטגוריה ותת-קטגוריה</th>
              <th className="p-3">סוג</th>
              <th className="p-3 text-left cursor-pointer hover:text-slate-900" onClick={() => toggleSort('amount')}>
                <div className="flex items-center justify-end gap-1">
                  <span>סכום</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="p-3 text-center">פעולות</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {paginatedTxs.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-slate-400">
                  לא נמצאו עסקאות העונות לסינון המבוקש.
                </td>
              </tr>
            ) : (
              paginatedTxs.map((tx) => {
                const isIncome = tx.direction === 'זיכוי';
                const isShelly = tx.accountOwner.includes('שלי');
                const isAvi = tx.accountOwner.includes('אבי');
                const isUnclassified = tx.category === 'לסיווג ידני';

                return (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Date */}
                    <td className="p-3 font-mono text-slate-700 whitespace-nowrap">
                      {tx.date}
                      <span className="block text-[10px] text-slate-400">{tx.budgetMonth}</span>
                    </td>

                    {/* Owner & Card */}
                    <td className="p-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                          isShelly
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : isAvi
                            ? 'bg-purple-50 text-purple-700 border border-purple-200'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {isShelly ? 'שלי' : isAvi ? 'אבי' : 'עו״ש משותף'}
                      </span>
                      {tx.last4Digits && (
                        <span className="block text-[10px] text-slate-400 font-mono">•••{tx.last4Digits}</span>
                      )}
                    </td>

                    {/* Merchant & Description */}
                    <td className="p-3">
                      <p className="font-bold text-slate-900 leading-tight">{tx.merchant}</p>
                      {tx.description && (
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{tx.description}</p>
                      )}
                    </td>

                    {/* Category */}
                    <td className="p-3">
                      {editingTxId === tx.id ? (
                        <div className="flex items-center gap-1">
                          <select
                            defaultValue={tx.category}
                            id={`cat-select-${tx.id}`}
                            aria-label="בחר קטגוריה חדשה"
                            className="text-xs bg-white border border-blue-400 rounded px-1.5 py-1"
                          >
                            {COMMON_CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => {
                              const el = document.getElementById(`cat-select-${tx.id}`) as HTMLSelectElement;
                              if (el) {
                                onUpdateCategory(tx.id, el.value);
                                setEditingTxId(null);
                              }
                            }}
                            className="p-1 bg-emerald-600 text-white rounded hover:bg-emerald-700"
                            title="שמור"
                          >
                            <Check className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                              isUnclassified
                                ? 'bg-amber-100 text-amber-800 border border-amber-300 font-bold'
                                : tx.category === 'השקעות'
                                ? 'bg-purple-100 text-purple-800 border border-purple-200 font-bold'
                                : isIncome
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                : 'bg-slate-100 text-slate-800'
                            }`}
                          >
                            {tx.category === 'השקעות' ? '💼 ' : ''}
                            {tx.category}
                          </span>
                          {tx.subCategory && (
                            <span className="text-[10px] text-slate-400">• {tx.subCategory}</span>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Fixed / Variable badge */}
                    <td className="p-3 whitespace-nowrap">
                      {tx.isFixed ? (
                        <span className="text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded border border-blue-100">
                          קבוע / הו״ק
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400">משתנה</span>
                      )}
                    </td>

                    {/* Amount */}
                    <td className="p-3 text-left whitespace-nowrap">
                      <span
                        className={`font-bold font-mono text-sm ${
                          isIncome
                            ? 'text-emerald-600'
                            : tx.category === 'השקעות'
                            ? 'text-purple-700'
                            : 'text-rose-700'
                        }`}
                      >
                        {isIncome ? '+' : '-'}
                        {mask(formatCurrency(tx.amount))}
                      </span>
                    </td>

                    {/* Quick actions */}
                    <td className="p-3 text-center">
                      <button
                        onClick={() => setEditingTxId(editingTxId === tx.id ? null : tx.id)}
                        className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                        title="סווג קטגוריה"
                      >
                        <Tag className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600">
        <div>
          מציג {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, sortedTransactions.length)} מתוך{' '}
          {sortedTransactions.length} עסקאות
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <span className="px-2 font-semibold">
            עמוד {currentPage} מתוך {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
