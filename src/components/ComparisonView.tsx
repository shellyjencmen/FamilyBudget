import React from 'react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/financeCalculations';
import { Users, CreditCard, ArrowLeftRight, Plane, ShoppingBag, Utensils } from 'lucide-react';

interface ComparisonViewProps {
  transactions: Transaction[];
  isPrivacyMode: boolean;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ transactions, isPrivacyMode }) => {
  const mask = (val: string) => (isPrivacyMode ? '•••• ₪' : val);

  // Split transactions
  const shellyTxs = transactions.filter((t) => t.accountOwner.includes('שלי') && t.direction === 'חיוב');
  const aviTxs = transactions.filter((t) => t.accountOwner.includes('אבי') && t.direction === 'חיוב');
  const jointTxs = transactions.filter((t) => t.accountOwner.includes('משותף') && t.direction === 'חיוב');

  const shellyTotal = shellyTxs.reduce((s, t) => s + t.amount, 0);
  const aviTotal = aviTxs.reduce((s, t) => s + t.amount, 0);
  const jointTotal = jointTxs.reduce((s, t) => s + t.amount, 0);
  const combinedTotal = shellyTotal + aviTotal + jointTotal || 1;

  // Foreign / Travel transactions
  const foreignTxs = transactions.filter(
    (t) =>
      t.description.includes('חו"ל') ||
      t.category === 'פנאי ובידור' && t.subCategory === 'נסיעות ולינה' ||
      t.merchant.includes('BOOKING') ||
      t.merchant.includes('JAPAN') ||
      t.merchant.includes('LONDON') ||
      t.merchant.includes('GetYourGuide')
  );

  // BIT / PayBox P2P transactions
  const p2pTxs = transactions.filter(
    (t) => t.merchant.includes('BIT') || t.merchant.includes('PAYBOX') || t.subCategory === 'העברת P2P'
  );
  const shellyP2P = p2pTxs.filter((t) => t.accountOwner.includes('שלי')).reduce((s, t) => s + t.amount, 0);
  const aviP2P = p2pTxs.filter((t) => t.accountOwner.includes('אבי')).reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-6">
      {/* Overview comparison cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Shelly Card */}
        <div className="bg-white p-5 rounded-xl border border-blue-200/80 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-blue-600"></div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">כרטיסי אשראי</span>
              <h3 className="text-lg font-bold text-slate-900">שלי יוניצמן</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center">
              שלי
            </div>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-xs text-slate-500">סך כל ההוצאות בתקופה</p>
              <p className="text-2xl font-bold text-slate-900">{mask(formatCurrency(shellyTotal))}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
              <span>מספר עסקאות:</span>
              <span className="font-semibold">{shellyTxs.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>ממוצע לעסקה:</span>
              <span className="font-semibold">
                {mask(formatCurrency(shellyTxs.length > 0 ? shellyTotal / shellyTxs.length : 0))}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>כרטיסים פעילים:</span>
              <span className="font-mono font-medium text-slate-700">3479, 3573, 8564</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>העברות BIT / פייבוקס:</span>
              <span className="font-semibold text-blue-700">{mask(formatCurrency(shellyP2P))}</span>
            </div>
          </div>
        </div>

        {/* Avi Card */}
        <div className="bg-white p-5 rounded-xl border border-purple-200/80 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-purple-600"></div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">כרטיסי אשראי</span>
              <h3 className="text-lg font-bold text-slate-900">אבי אברהם יוניצמן</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold text-sm flex items-center justify-center">
              אבי
            </div>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-xs text-slate-500">סך כל ההוצאות בתקופה</p>
              <p className="text-2xl font-bold text-slate-900">{mask(formatCurrency(aviTotal))}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
              <span>מספר עסקאות:</span>
              <span className="font-semibold">{aviTxs.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>ממוצע לעסקה:</span>
              <span className="font-semibold">
                {mask(formatCurrency(aviTxs.length > 0 ? aviTotal / aviTxs.length : 0))}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>כרטיסים פעילים:</span>
              <span className="font-mono font-medium text-slate-700">0732, 2016</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>העברות BIT / פייבוקס:</span>
              <span className="font-semibold text-purple-700">{mask(formatCurrency(aviP2P))}</span>
            </div>
          </div>
        </div>

        {/* Joint Account Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-slate-600"></div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">חשבון בנק</span>
              <h3 className="text-lg font-bold text-slate-900">עו״ש והעברות משותפות</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 font-bold text-sm flex items-center justify-center">
              עו״ש
            </div>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-xs text-slate-500">הורדות ישירות (משכנתא/עמלות/העברות)</p>
              <p className="text-2xl font-bold text-slate-900">{mask(formatCurrency(jointTotal))}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
              <span>משכנתא חודשית (טפחות):</span>
              <span className="font-semibold">₪2,451 / חודש</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>משיכות מזומן מכספומט:</span>
              <span className="font-semibold">₪2,000 / משיכה</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>קופת חולים מכבי:</span>
              <span className="font-semibold">~₪450 / חודש</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>שכר לימוד / חינוך:</span>
              <span className="font-semibold">לפיד אפיקי דעת / אמ״ית</span>
            </div>
          </div>
        </div>
      </div>

      {/* Split visual bar */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <ArrowLeftRight className="w-4 h-4 text-blue-600" />
          יחס חלוקת ההוצאות הכוללת
        </h3>
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex">
          <div
            style={{ width: `${Math.round((shellyTotal / combinedTotal) * 100)}%` }}
            className="bg-blue-500 h-full transition-all duration-500"
            title={`שלי: ${Math.round((shellyTotal / combinedTotal) * 100)}%`}
          ></div>
          <div
            style={{ width: `${Math.round((aviTotal / combinedTotal) * 100)}%` }}
            className="bg-purple-500 h-full transition-all duration-500"
            title={`אבי: ${Math.round((aviTotal / combinedTotal) * 100)}%`}
          ></div>
          <div
            style={{ width: `${Math.round((jointTotal / combinedTotal) * 100)}%` }}
            className="bg-slate-400 h-full transition-all duration-500"
            title={`עו״ש/משותף: ${Math.round((jointTotal / combinedTotal) * 100)}%`}
          ></div>
        </div>
        <div className="flex items-center justify-between mt-2 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <span>שלי ({Math.round((shellyTotal / combinedTotal) * 100)}%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
            <span>אבי ({Math.round((aviTotal / combinedTotal) * 100)}%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
            <span>עו״ש משותף ({Math.round((jointTotal / combinedTotal) * 100)}%)</span>
          </div>
        </div>
      </div>

      {/* Travel & International Expenses Insights */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Plane className="w-4 h-4 text-sky-600" />
            ניתוח עסקאות חו״ל, מלונות ונסיעות ({foreignTxs.length} עסקאות)
          </h3>
          <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
            סך הכל: {mask(formatCurrency(foreignTxs.reduce((s, t) => s + t.amount, 0)))}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
            <p className="font-bold text-slate-800 mb-1">🇯🇵 נסיעה ליפן (ספטמבר 2025)</p>
            <p className="text-slate-600">מלונות Okura Kyoto, Shibuya, רכבות JR Central, קניות Uniqlo.</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
            <p className="font-bold text-slate-800 mb-1">🇬🇧 נסיעה ללונדון (מאי 2026)</p>
            <p className="text-slate-600">כרטיסי המילטון, מלונות Apartment Ar, קניות Primark, נסיעות TFL.</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
            <p className="font-bold text-slate-800 mb-1">🌴 חופשה באילת (ינואר 2026)</p>
            <p className="text-slate-600">מלון רויאל גארדן, אטרקציות וקטור, קניות ביג אילת ללא מע״מ.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
