import React from 'react';
import { formatCurrency } from '../utils/financeCalculations';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, PiggyBank, Repeat, Users, AlertCircle } from 'lucide-react';

interface KpiCardsProps {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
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
  totalExpense,
  netBalance,
  fixedExpense,
  variableExpense,
  shellyExpense,
  aviExpense,
  unclassifiedCount,
  unclassifiedAmount,
  isPrivacyMode,
  selectedPeriodName,
}) => {
  const savingsRate = totalIncome > 0 ? Math.round((netBalance / totalIncome) * 100) : 0;
  const fixedPercent = totalExpense > 0 ? Math.round((fixedExpense / totalExpense) * 100) : 0;

  const mask = (val: string) => (isPrivacyMode ? '•••••• ₪' : val);

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Balance / Net */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            מאזן תזרים נטו ({selectedPeriodName})
          </p>
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${netBalance >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            <Wallet className="w-4 h-4" />
          </div>
        </div>
        <h3 className={`text-2xl font-bold tracking-tight ${netBalance >= 0 ? 'text-slate-900' : 'text-rose-600'}`}>
          {mask(formatCurrency(netBalance))}
        </h3>
        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-600">
          <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold ${netBalance >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
            {netBalance >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            שיעור חיסכון: {savingsRate}%
          </span>
          <span className="text-slate-400">מההכנסות שנכנסו</span>
        </div>
      </div>

      {/* Total Income */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            סך כל ההכנסות
          </p>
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
          <span>כולל משכורות, קצבאות והחזרים</span>
          <span className="font-semibold text-emerald-700">100%</span>
        </p>
      </div>

      {/* Total Expense */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            סך כל ההוצאות
          </p>
          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
            <PiggyBank className="w-4 h-4" />
          </div>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">
          {mask(formatCurrency(totalExpense))}
        </h3>
        <div className="mt-2.5 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-rose-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 80)}%` }}
          ></div>
        </div>
        <p className="mt-2 text-xs text-slate-500 flex justify-between">
          <span>ניצול הכנסה: {totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0}%</span>
          <span className="font-semibold text-rose-700">משפחתי</span>
        </p>
      </div>

      {/* Fixed vs Variable & Unclassified Alerts */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            הוצאות קבועות ומנויים
          </p>
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Repeat className="w-4 h-4" />
          </div>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">
          {mask(formatCurrency(fixedExpense))}
        </h3>
        <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
          <span className="font-medium text-blue-700">{fixedPercent}% קבוע / הו״ק</span>
          <span>משתנה: {mask(formatCurrency(variableExpense))}</span>
        </div>
        {unclassifiedCount > 0 && (
          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-amber-700 font-medium">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>{unclassifiedCount} עסקאות ({mask(formatCurrency(unclassifiedAmount))}) ממתינות לסיווג</span>
          </div>
        )}
      </div>
    </section>
  );
};
