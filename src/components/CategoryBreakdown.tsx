import React, { useState } from 'react';
import { CategorySummary } from '../types';
import { formatCurrency } from '../utils/financeCalculations';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieIcon, ChevronDown, ChevronUp, Filter } from 'lucide-react';

interface CategoryBreakdownProps {
  categories: CategorySummary[];
  isPrivacyMode: boolean;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  categoryMode: 'all_debits' | 'living_only' | 'investments_only';
  setCategoryMode: (mode: 'all_debits' | 'living_only' | 'investments_only') => void;
}

const COLORS = [
  '#2563eb', // Blue
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#f43f5e', // Rose
  '#8b5cf6', // Violet
  '#06b6d4', // Cyan
  '#ec4899', // Pink
  '#64748b', // Slate
  '#84cc16', // Lime
  '#d97706', // Warm Amber
];

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({
  categories,
  isPrivacyMode,
  selectedCategory,
  onSelectCategory,
  categoryMode,
  setCategoryMode,
}) => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const topCategories = categories.slice(0, 7);
  const pieData = topCategories.map((c) => ({
    name: c.name,
    value: c.total,
  }));

  const mask = (val: string) => (isPrivacyMode ? '•••• ₪' : val);

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-blue-600" />
            פילוח הוצאות לפי קטגוריות
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            התפלגות הוצאות, תתי קטגוריות וחלוקה בין שלי לאבי
          </p>
        </div>

        {/* View Mode Tabs */}
        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-medium self-stretch sm:self-auto">
          <button
            onClick={() => setCategoryMode('living_only')}
            className={`px-2.5 py-1 rounded-md transition-all ${
              categoryMode === 'living_only'
                ? 'bg-white shadow-2xs font-bold text-rose-700'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            הוצאות שוטפות
          </button>
          <button
            onClick={() => setCategoryMode('all_debits')}
            className={`px-2.5 py-1 rounded-md transition-all ${
              categoryMode === 'all_debits'
                ? 'bg-white shadow-2xs font-bold text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            כל החיובים
          </button>
          <button
            onClick={() => setCategoryMode('investments_only')}
            className={`px-2.5 py-1 rounded-md transition-all ${
              categoryMode === 'investments_only'
                ? 'bg-white shadow-2xs font-bold text-purple-700'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            השקעות בלבד
          </button>
        </div>
      </div>

      {selectedCategory !== 'all' && (
        <div className="mb-3 flex items-center justify-between bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg text-xs">
          <span className="text-blue-900 font-semibold">מסונן כעת לפי: {selectedCategory}</span>
          <button
            onClick={() => onSelectCategory('all')}
            className="text-blue-700 hover:text-blue-900 font-bold flex items-center gap-1"
          >
            <Filter className="w-3 h-3" />
            איפוס סינון
          </button>
        </div>
      )}

      {/* Mini Donut + Top Category List */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Donut chart */}
        <div className="md:col-span-4 h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={2}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val: any) => mask(formatCurrency(Number(val) || 0))}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                  direction: 'rtl',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Categories List with Progress Bars */}
        <div className="md:col-span-8 space-y-2.5 max-h-64 overflow-y-auto pr-1">
          {categories.map((cat, idx) => {
            const isSelected = selectedCategory === cat.name;
            const isExpanded = expandedCategory === cat.name;
            const color = COLORS[idx % COLORS.length];

            return (
              <div
                key={cat.name}
                className={`p-2 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-blue-50/70 border-blue-300 ring-1 ring-blue-400'
                    : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-2 flex-1 cursor-pointer"
                    onClick={() => onSelectCategory(isSelected ? 'all' : cat.name)}
                  >
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }}></div>
                    <span className="text-xs font-bold text-slate-800 hover:text-blue-600 transition-colors">
                      {cat.name}
                    </span>
                    <span className="text-[11px] text-slate-500">({cat.count} פעולות)</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-slate-900">{mask(formatCurrency(cat.total))}</span>
                    <span className="text-xs font-bold text-slate-500 w-10 text-left">{cat.percentage}%</span>
                    <button
                      onClick={() => setExpandedCategory(isExpanded ? null : cat.name)}
                      className="text-slate-400 hover:text-slate-600 p-0.5 rounded"
                      title="הצג תתי קטגוריות"
                    >
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-200/70 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, cat.percentage * 2)}%`, backgroundColor: color }}
                  ></div>
                </div>

                {/* Subcategories dropdown */}
                {isExpanded && (
                  <div className="mt-2.5 pt-2 border-t border-slate-200/60 pl-3 space-y-1">
                    <p className="text-[11px] font-semibold text-slate-500 mb-1">פירוט תתי-קטגוריה:</p>
                    {Object.entries(cat.subCategories).map(([subName, subTotal]) => (
                      <div key={subName} className="flex items-center justify-between text-[11px] text-slate-600">
                        <span>• {subName}</span>
                        <span className="font-medium">{mask(formatCurrency(Number(subTotal) || 0))}</span>
                      </div>
                    ))}
                    <div className="mt-1 pt-1 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                      <span>שלי: {mask(formatCurrency(cat.shellyAmount))}</span>
                      <span>אבי: {mask(formatCurrency(cat.aviAmount))}</span>
                      <span>עו״ש/משותף: {mask(formatCurrency(cat.jointAmount))}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
