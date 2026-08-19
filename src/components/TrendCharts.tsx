import React, { useState } from 'react';
import { MonthlySummary } from '../types';
import { formatCurrency } from '../utils/financeCalculations';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';
import { BarChart3, TrendingUp, Layers } from 'lucide-react';

interface TrendChartsProps {
  monthlyData: MonthlySummary[];
  isPrivacyMode: boolean;
  onSelectMonth?: (month: string) => void;
  selectedMonthFilter: string;
}

export const TrendCharts: React.FC<TrendChartsProps> = ({
  monthlyData,
  isPrivacyMode,
  onSelectMonth,
  selectedMonthFilter,
}) => {
  const [chartType, setChartType] = useState<'incomeExpense' | 'breakdown' | 'netArea'>('incomeExpense');

  const formatTooltipValue = (value: any) => {
    if (isPrivacyMode) return '•••• ₪';
    return formatCurrency(Number(value) || 0);
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            מגמות הכנסות והוצאות לאורך זמן
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            השוואה חודשית, תזרים נטו וחלוקת הוצאות לאורך השנה
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200/80 text-xs font-medium self-stretch sm:self-auto">
          <button
            onClick={() => setChartType('incomeExpense')}
            className={`px-3 py-1 rounded-md transition-all ${
              chartType === 'incomeExpense'
                ? 'bg-white shadow-2xs font-bold text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            הכנסות / הוצאות / השקעות
          </button>
          <button
            onClick={() => setChartType('breakdown')}
            className={`px-3 py-1 rounded-md transition-all ${
              chartType === 'breakdown'
                ? 'bg-white shadow-2xs font-bold text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            חלוקה לפי שיוך
          </button>
          <button
            onClick={() => setChartType('netArea')}
            className={`px-3 py-1 rounded-md transition-all ${
              chartType === 'netArea'
                ? 'bg-white shadow-2xs font-bold text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            תזרים נטו מצטבר
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-72 w-full">
        {monthlyData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-400 text-sm">
            אין נתונים להצגה בתקופה זו
          </div>
        ) : chartType === 'incomeExpense' ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <YAxis
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
                tick={{ fill: '#64748b', fontSize: 11 }}
                tickFormatter={(val) => (isPrivacyMode ? '₪' : `${Math.round(val / 1000)}k`)}
              />
              <Tooltip
                formatter={formatTooltipValue}
                labelStyle={{ fontWeight: 'bold', color: '#0f172a' }}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  fontSize: '12px',
                  direction: 'rtl',
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                formatter={(val) =>
                  val === 'income'
                    ? 'הכנסות (כל הזיכויים)'
                    : val === 'livingExpense'
                    ? 'הוצאות שוטפות ומחיה'
                    : val === 'investments'
                    ? 'השקעות (אקסלנס)'
                    : val
                }
              />
              <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={24} name="income" />
              <Bar dataKey="livingExpense" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={24} name="livingExpense" />
              <Bar dataKey="investments" fill="#a855f7" radius={[4, 4, 0, 0]} maxBarSize={24} name="investments" />
            </BarChart>
          </ResponsiveContainer>
        ) : chartType === 'breakdown' ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <YAxis
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
                tick={{ fill: '#64748b', fontSize: 11 }}
                tickFormatter={(val) => (isPrivacyMode ? '₪' : `${Math.round(val / 1000)}k`)}
              />
              <Tooltip
                formatter={formatTooltipValue}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  fontSize: '12px',
                  direction: 'rtl',
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                formatter={(val) =>
                  val === 'shellyLivingExpense'
                    ? 'הוצאות שוטפות שלי'
                    : val === 'aviLivingExpense'
                    ? 'הוצאות שוטפות אבי'
                    : val === 'jointLivingExpense'
                    ? 'הוצאות עו״ש (משכנתא/ביטוח)'
                    : val === 'investments'
                    ? 'השקעות (אקסלנס)'
                    : val
                }
              />
              <Bar dataKey="shellyLivingExpense" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} name="shellyLivingExpense" />
              <Bar dataKey="aviLivingExpense" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} name="aviLivingExpense" />
              <Bar dataKey="jointLivingExpense" stackId="a" fill="#64748b" radius={[0, 0, 0, 0]} name="jointLivingExpense" />
              <Bar dataKey="investments" stackId="a" fill="#d946ef" radius={[4, 4, 0, 0]} name="investments" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
              <defs>
                <linearGradient id="netGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <YAxis
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
                tick={{ fill: '#64748b', fontSize: 11 }}
                tickFormatter={(val) => (isPrivacyMode ? '₪' : `${Math.round(val / 1000)}k`)}
              />
              <Tooltip
                formatter={formatTooltipValue}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  fontSize: '12px',
                  direction: 'rtl',
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                formatter={() => 'מאזן נטו (הכנסות פחות הוצאות)'}
              />
              <Area
                type="monotone"
                dataKey="net"
                stroke="#2563eb"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#netGradient)"
                name="net"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Interactive month pills */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs text-slate-500 font-medium">סינון מהיר לפי חודש:</span>
        <div className="flex items-center gap-1 flex-wrap">
          <button
            onClick={() => onSelectMonth && onSelectMonth('all')}
            className={`px-2 py-0.5 rounded text-xs transition-colors ${
              selectedMonthFilter === 'all'
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            כל התקופות
          </button>
          {monthlyData.map((m) => (
            <button
              key={m.month}
              onClick={() => onSelectMonth && onSelectMonth(m.month)}
              className={`px-2 py-0.5 rounded text-xs transition-colors ${
                selectedMonthFilter === m.month
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {m.month}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
