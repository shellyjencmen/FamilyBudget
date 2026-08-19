import React from 'react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/financeCalculations';
import {
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ArrowRight,
  Receipt,
  CreditCard,
  TrendingDown,
  Sparkles,
} from 'lucide-react';

interface InsightsAndActionsProps {
  transactions: Transaction[];
  onFilterUnclassified: () => void;
  onFilterCategory: (cat: string) => void;
  isPrivacyMode: boolean;
}

export const InsightsAndActions: React.FC<InsightsAndActionsProps> = ({
  transactions,
  onFilterUnclassified,
  onFilterCategory,
  isPrivacyMode,
}) => {
  const mask = (val: string) => (isPrivacyMode ? '•••• ₪' : val);

  // 1. Unclassified transactions
  const unclassified = transactions.filter((t) => t.category === 'לסיווג ידני');
  const unclassifiedTotal = unclassified.reduce((s, t) => s + t.amount, 0);

  // 2. Fixed recurring subscriptions
  const subscriptions = transactions.filter(
    (t) =>
      t.merchant.includes('SPOTIFY') ||
      t.merchant.includes('NETFLIX') ||
      t.merchant.includes('CANVA') ||
      t.merchant.includes('ג\'רוסלם פוסט') ||
      t.merchant.includes('מקור ראשון') ||
      t.merchant.includes('BASE44')
  );
  const subTotal = subscriptions.reduce((s, t) => s + t.amount, 0);

  // 3. Supermarket vs Restaurants ratio
  const supermarkets = transactions.filter(
    (t) => t.category === 'מזון וסופר' || t.subCategory === 'סופרמרקט' || t.subCategory === 'מוצרי מזון'
  );
  const restaurants = transactions.filter(
    (t) => t.category === 'מסעדות' || t.subCategory === 'מסעדה/בית קפה' || t.subCategory === 'מסעדה/משלוח'
  );
  const superTotal = supermarkets.reduce((s, t) => s + t.amount, 0);
  const restTotal = restaurants.reduce((s, t) => s + t.amount, 0);

  // 4. Large single expenses (> 1,500 ILS)
  const largeExpenses = transactions.filter((t) => t.direction === 'חיוב' && t.amount >= 1500 && !t.merchant.includes('משכנתא'));

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-l from-blue-900 to-slate-900 text-white p-5 rounded-xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0 border border-blue-400/30">
            <Sparkles className="w-5 h-5 text-blue-300" />
          </div>
          <div>
            <h3 className="font-bold text-base">מרכז תובנות והמלצות לפעולה (Call For Action)</h3>
            <p className="text-xs text-slate-300">
              ניתוח תקציב אוטומטי המזהה הזדמנויות לחיסכון, עסקאות הדורשות סיווג ובקרת מנויים
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full font-bold border border-emerald-500/30">
            תקציב במצב חיובי
          </span>
        </div>
      </div>

      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Action 1: Unclassified Items */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                <AlertTriangle className="w-3.5 h-3.5" />
                דרוש סיווג ידני
              </span>
              <span className="text-xs font-bold text-slate-900">{unclassified.length} עסקאות</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">
              עסקאות ללא קטגוריה סופית ({mask(formatCurrency(unclassifiedTotal))})
            </h4>
            <p className="text-xs text-slate-600 mb-4">
              קיימות עסקאות המסומנות כ'לסיווג ידני'. סיווגן יאפשר דייקנות מקסימלית בדוחות הפילוח וזיהוי חריגות.
            </p>
          </div>
          <button
            onClick={onFilterUnclassified}
            className="w-full py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>פתח וסווג עסקאות עכשיו</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Action 2: Subscriptions & Recurring */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                <Receipt className="w-3.5 h-3.5" />
                בקרת מנויים חודשיים
              </span>
              <span className="text-xs font-bold text-slate-900">{mask(formatCurrency(subTotal))} מצטבר</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">
              בדיקת מנויים: Spotify, עיתונות, Canva, Netflix
            </h4>
            <p className="text-xs text-slate-600 mb-4">
              זוהו מספר מנויים חודשיים שחוזרים בעקביות. כדאי לבדוק האם כל המנויים נמצאים בשימוש פעיל על ידי שלי או אבי.
            </p>
          </div>
          <button
            onClick={() => onFilterCategory('מנויים ודיגיטל')}
            className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>הצג מנויים ודיגיטל</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Action 3: Dining Out vs Grocery */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                <TrendingDown className="w-3.5 h-3.5" />
                יחס מסעדות מול סופר
              </span>
              <span className="text-xs font-bold text-slate-900">
                {Math.round((restTotal / (superTotal + restTotal || 1)) * 100)}% מסעדות
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">
              מסעדות ({mask(formatCurrency(restTotal))}) מול סופר ({mask(formatCurrency(superTotal))})
            </h4>
            <p className="text-xs text-slate-600 mb-4">
              הוצאות על מסעדות ובתי קפה מהוות נתח משמעותי מתקציב המזון. הגדרת יעד חודשי למסעדות יכולה לחסוך מעל ₪1,000 בחודש.
            </p>
          </div>
          <button
            onClick={() => onFilterCategory('מסעדות')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>צפה בהוצאות מסעדות</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Action 4: Large Outliers Review */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                <Flame className="w-3.5 h-3.5" />
                עסקאות גדולות ומיוחדות
              </span>
              <span className="text-xs font-bold text-slate-900">{largeExpenses.length} עסקאות חריגות</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">
              רכישות משמעותיות (מעל ₪1,500)
            </h4>
            <p className="text-xs text-slate-600 mb-4">
              כולל רהיטים (איקאה/מרכז הדקרוציה), אלקטרוניקה, שכר לימוד שנתי, חופשות ומלונות.
            </p>
          </div>
          <button
            onClick={() => onFilterCategory('קניות')}
            className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>סקור רכישות גדולות</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
