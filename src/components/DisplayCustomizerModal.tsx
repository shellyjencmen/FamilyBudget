import React from 'react';
import { Sliders, GitBranch, Layers, CheckCircle2, ShieldAlert, Cpu, ArrowRight, X } from 'lucide-react';

interface DisplayCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  showKpis: boolean;
  setShowKpis: (val: boolean) => void;
  showTrends: boolean;
  setShowTrends: (val: boolean) => void;
  showCategories: boolean;
  setShowCategories: (val: boolean) => void;
}

export const DisplayCustomizerModal: React.FC<DisplayCustomizerModalProps> = ({
  isOpen,
  onClose,
  showKpis,
  setShowKpis,
  showTrends,
  setShowTrends,
  showCategories,
  setShowCategories,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-3xl w-full border border-slate-200 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">מדריך: ביצוע שינויים בטוחים בתצוגה</h3>
              <p className="text-xs text-slate-500">
                איך משדרגים ומעדכנים את הדשבורד מבלי לפגוע בגרסה הקיימת ובנתונים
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
          {/* Question Answer Summary (Answers Question 4) */}
          <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-200">
            <h4 className="font-bold text-sm text-blue-950 mb-1 flex items-center gap-1.5">
              <GitBranch className="w-4 h-4 text-blue-600" />
              איך מבצעים שינוי בדשבורד ומעלים אותו כך שלא יפגע בדשבורד הקיים?
            </h4>
            <p className="text-blue-900 leading-relaxed text-[11px]">
              כדי להוסיף גרפים חדשים, לשנות פילוחים או לעצב מחדש את הדשבורד מבלי לגרום לתקלות, מומלץ לעבוד לפי <strong>מתודולוגיית 4 השלבים</strong> המקובלת בפיתוח תוכנה מודרני:
            </p>
          </div>

          {/* 4 Steps Guide */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">1</span>
                <span>סביבת בדיקות נפרדת (Preview / Staging)</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                ב-Google AI Studio קיים Development App URL נפרד מה-Shared App URL. מפתחים ובודקים את השינויים בסביבת הפיתוח הפרטית לפני ביצוע Share/Deploy לגרסה הראשית.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">2</span>
                <span>תאימות לאחור של מבנה ה-CSV</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                אם מוסיפים עמודות חדשות לקובץ ה-Excel/CSV, יש לתכנן את הקוד כך שישתמש בערכי ברירת מחדל (Default values) אם עמודה מסוימת חסרה בקבצים ישנים.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">3</span>
                <span>מתגי תצוגה והתאמה אישית (Feature Toggles)</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                ניתן להפעיל או להסתיר רכיבים חדשים בלחיצת כפתור (כמו בפאנל שלמטה), כך שמשתמש יכול לבחור את התצוגה המועדפת עליו מבלי לכפות שינוי גורף.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">4</span>
                <span>אפשרות שחזור מהיר (Instant Rollback)</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                שמירת גרסת ה-Git או הורדת גיבוי של הקוד לפני שינויים גדולים מאפשרת חזרה לגרסה היציבה הקודמת בלחיצת כפתור אחת בכל רגע.
              </p>
            </div>
          </div>

          {/* Interactive Widget Toggles */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <h4 className="font-bold text-slate-900 text-xs">התאמת רכיבי הדשבורד (Live Widget Toggles):</h4>
            <div className="flex flex-wrap gap-4 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showKpis}
                  onChange={(e) => setShowKpis(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span className="font-medium text-slate-800">כרטיסי מדדים (KPIs)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTrends}
                  onChange={(e) => setShowTrends(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span className="font-medium text-slate-800">גרף מגמות לאורך זמן</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCategories}
                  onChange={(e) => setShowCategories(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span className="font-medium text-slate-800">פילוח קטגוריות ותתי-קטגוריות</span>
              </label>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
};
