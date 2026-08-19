import React, { useState } from 'react';
import { ShieldCheck, Lock, Key, Server, Globe, CheckCircle2, X, AlertTriangle, Eye, EyeOff, Sparkles } from 'lucide-react';

interface SecurityGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  pinCode: string;
  setPinCode: (pin: string) => void;
}

export const SecurityGuideModal: React.FC<SecurityGuideModalProps> = ({
  isOpen,
  onClose,
  pinCode,
  setPinCode,
}) => {
  const [tempPin, setTempPin] = useState(pinCode);
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleSavePin = () => {
    setPinCode(tempPin);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-3xl w-full border border-slate-200 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">אבטחת מידע, החצנה וגישה מרחוק</h3>
              <p className="text-xs text-slate-500">
                מענה מקצועי לשאלת אבטחת המידע ושמירה על פרטיות הנתונים הפיננסיים
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200/60"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700">
          {/* Question Answer Summary */}
          <div className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-200">
            <h4 className="font-bold text-sm text-emerald-950 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              האם יש עניין של אבטחת מידע בהחצנת הדשבורד?
            </h4>
            <p className="text-emerald-900 leading-relaxed">
              <strong>כן, בהחלט.</strong> נתונים פיננסיים (משכורות, פירוט כרטיסי אשראי, העברות בנקאיות והרגלי צריכה) הם מידע רגיש ביותר. כאשר מחצינים את הדשבורד כדי ששלי ואבי יוכלו להיכנס מכל מקום (מחשב, טלפון, חו"ל), חובה ליישם את עקרונות האבטחה הבאים:
            </p>
          </div>

          {/* Calculation Methodology & Rules */}
          <div className="p-4 bg-blue-50/70 rounded-xl border border-blue-200">
            <h4 className="font-bold text-sm text-blue-950 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-blue-600" />
              עקרונות חישוב התזרים וההפרדה בדשבורד:
            </h4>
            <div className="space-y-2 text-[11px] text-blue-900 leading-relaxed">
              <p>
                <strong>1. הכנסות = כל מה שמסומן כזיכוי:</strong> משכורת שלי, משכורת אבי, קצבאות ביטוח לאומי, החזרי ביטוח/מס והפקדות.
              </p>
              <p>
                <strong>2. סך כל ההוצאות = כל מה שמסומן כחיוב:</strong> סך כל התנועות היוצאות מהחשבונות וכרטיסי האשראי.
              </p>
              <p>
                <strong>3. השקעות וחיסכון (מתוך ההוצאות):</strong> מתוך החיובים, תנועות המסווגות בקטגוריית "השקעות" (העברות לאקסלנס) מנוטרות ומוצגות בנפרד מעמודת המחיה השוטפת.
              </p>
              <p>
                <strong>4. הוצאות שוטפות ומחיה:</strong> כל החיובים שאינם השקעות (סופרמרקט, משכנתא, דלק, ביטוחים, חינוך, מסעדות, פנאי וביגוד).
              </p>
              <p>
                <strong>5. תזרים פנוי נטו:</strong> סך ההכנסות (זיכויים) פחות סך כל ההוצאות (חיובים) = העודף שנצבר בעו״ש.
              </p>
            </div>
          </div>

          {/* 4 Pillars of Financial Security */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                <Globe className="w-4 h-4 text-blue-600" />
                <span>1. הצפנת תעבורה (TLS / HTTPS)</span>
              </div>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                כל התקשורת מול האפליקציה מוצפנת ב-HTTPS עם תעודת SSL מאומתת (Cloud Run), המונעת ציתות או גניבת נתונים ברשתות Wi-Fi ציבוריות.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                <Lock className="w-4 h-4 text-purple-600" />
                <span>2. נעילת קוד סודי (PIN / Password Lock)</span>
              </div>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                הגנה מקומית בדפדפן המאפשרת לקבוע קוד גישה מהיר (למטה) למניעת הצצה ממכשירים משותפים.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                <Server className="w-4 h-4 text-emerald-600" />
                <span>3. בידוד נתונים והסוואת ספרות כרטיס</span>
              </div>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                מספרי הכרטיס מוצגים ב-4 ספרות אחרונות בלבד (Masked). אין שמירה של פרטי תוקף או קוד CVV.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                <Key className="w-4 h-4 text-amber-600" />
                <span>4. בקרת גישה (Role-Based / Auth)</span>
              </div>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                ניתן להפעיל אימות Google Auth או Firebase Auth כך שרק כתובות הדוא״ל המורשות (שלי ואבי) יקבלו גישה.
              </p>
            </div>
          </div>

          {/* Interactive PIN Lock Setup */}
          <div className="p-4 bg-slate-100 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="font-bold text-slate-900">הגדר קוד PIN לנעילת מסך מהירה:</p>
              <p className="text-[11px] text-slate-500">קוד זה ידרוש הזנה בפתיחת האפליקציה</p>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="password"
                maxLength={6}
                placeholder="הזן 4-6 ספרות"
                value={tempPin}
                onChange={(e) => setTempPin(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-mono text-center w-32 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={handleSavePin}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors text-xs"
              >
                {isSaved ? 'נשמר!' : 'שמור PIN'}
              </button>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs"
          >
            הבנתי, תודה
          </button>
        </div>
      </div>
    </div>
  );
};
