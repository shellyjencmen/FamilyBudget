import React from 'react';
import { formatCurrency } from '../utils/financeCalculations';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, PiggyBank, Briefcase, Repeat, AlertCircle } from 'lucide-react';

interface KpiCardsProps {
  totalIncome: number; // כל הזיכויים
  livingExpense: number; // כל החיובים ללא השקעות
  totalInvestments: number; // חיובים בקטגוריית השקעות
  totalExpense: number; // סך כל החיובים (livingExpense + totalInvestments)
  netBalance: number; // totalIncome - totalExpense
  netBeforeInvestments: number; // totalIncome - livingExpense
  fixedExpense: number;
  variableExpense: number;
  shellyExpense: number;
  aviExpense: number;
  unclassifiedCount: number;
  unclassifiedAmount: number;
  isPrivacyMode: boolean;
  selectedPeriodName: string;
}

export const KpiCards: React.FC<KpiCardsProps> = ({
  totalIncome,
  livingExpense,
  totalInvestments,
  totalExpense,
  netBalance,
  netBeforeInvestments,
  fixedExpense,
  variableExpense,
  shellyExpense,
  aviExpense,
  unclassifiedCount,
  unclassifiedAmount,
  isPrivacyMode,
  selectedPeriodName,
}) => {
  const livingPercent = totalIncome > 0 ? Math.round((livingExpense / totalIncome) * 100) : 0;
  const investmentPercent = totalIncome > 0 ? Math.round((totalInvestments / totalIncome) * 100) : 0;
  const totalDebitPercent = totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0;
  const totalSavingsRate = totalIncome > 0 ? Math.round(((totalInvestments + netBalance) / totalIncome) * 100) : 0;

  const mask = (val: string) => (isPrivacyMode ? '•••••• ₪' : val);

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Total Income (All Credits) */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs transition-all hover:border-slate-300">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
              1. הכנסות (כל הזיכויים)
            </p>
            <span className="text-[10px] text-slate-400 font-medium">{selectedPeriodName}</span>
          </div>
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">
          {mask(formatCurrency(totalIncome))}
        </h3>
        <div className="mt-2.5 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div className="bg-emerald-500 h-full rounded-full w-full"></div>
        </div>
        <p className="mt-2 text-xs text-slate-500 flex justify-between">
          <span>משכורות, קצבאות והחזרים</span>
          <span className="font-bold text-emerald-700">100% תזרים</span>
        </p>
      </div>

      {/* 2. Living Expenses (Debits excluding Investments) */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs transition-all hover:border-slate-300">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-xs font-bold text-rose-800 uppercase tracking-wider">
              2. הוצאות שוטפות ומחיה
            </p>
            <span className="text-[10px] text-slate-400 font-medium">חיובים ללא השקעות</span>
          </div>
          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
            <PiggyBank className="w-4 h-4" />
          </div>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">
          {mask(formatCurrency(livingExpense))}
        </h3>
        <div className="mt-2.5 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-rose-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, livingPercent)}%` }}
          ></div>
        </div>
        <p className="mt-2 text-xs text-slate-500 flex justify-between">
          <span>סופר, אשראי, דיור, ביטוח</span>
          <span className="font-bold text-rose-700">{livingPercent}% מההכנסה</span>
        </p>
      </div>

      {/* 3. Investments & Savings (Debits categorized as Investments) */}
      <div className="bg-white p-5 rounded-xl border border-purple-200/80 shadow-xs transition-all hover:border-purple-300">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-xs font-bold text-purple-900 uppercase tracking-wider">
              3. השקעות וחיסכון
            </p>
            <span className="text-[10px] text-purple-600 font-medium">מתוך ההוצאות: קטגוריית השקעות</span>
          </div>
          <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
            <Briefcase className="w-4 h-4" />
          </div>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-purple-950">
          {mask(formatCurrency(totalInvestments))}
        </h3>
        <div className="mt-2.5 w-full bg-purple-100 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-purple-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, investmentPercent)}%` }}
          ></div>
        </div>
        <p className="mt-2 text-xs text-purple-800 flex justify-between">
          <span>העברות לתיק אקסלנס</span>
          <span className="font-bold text-purple-700">{investmentPercent}% מההכנסה</span>
        </p>
      </div>

      {/* 4. Net Cashflow (Income - Total Debits) */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs transition-all hover:border-slate-300">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              4. תזרים פנוי נטו
            </p>
            <span className="text-[10px] text-slate-400 font-medium">הכנסות פחות כל החיובים</span>
          </div>
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${netBalance >= 0 ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
            <Wallet className="w-4 h-4" />
          </div>
        </div>
        <h3 className={`text-2xl font-bold tracking-tight ${netBalance >= 0 ? 'text-slate-900' : 'text-amber-700'}`}>
          {mask(formatCurrency(netBalance))}
        </h3>
        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-600">
          <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold ${netBalance >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
            {netBalance >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            שיעור צבירה כולל: {totalSavingsRate}%
          </span>
          <span className="text-slate-400">עודף בעו״ש</span>
        </div>
        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>סך כל החיובים: {mask(formatCurrency(totalExpense))} ({totalDebitPercent}%)</span>
          <span className="text-slate-600">עודף לפני השקעות: {mask(formatCurrency(netBeforeInvestments))}</span>
        </div>
      </div>
    </section>
  );
};
