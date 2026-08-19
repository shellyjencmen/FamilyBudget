import React from 'react';
import { ShieldCheck, RefreshCw, GitBranch, BarChart3, Lock, CheckCircle2, ArrowRight, UploadCloud, Sliders } from 'lucide-react';

interface ComprehensiveGuideViewProps {
  onOpenSyncModal: () => void;
  onOpenSecurityModal: () => void;
  onOpenCustomizerModal: () => void;
}

export const ComprehensiveGuideView: React.FC<ComprehensiveGuideViewProps> = ({
  onOpenSyncModal,
  onOpenSecurityModal,
  onOpenCustomizerModal,
}) => {
  return (
    <div className="space-y-6">
      {/* Guide Hero Card */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-2">
          מדריך מקיף: ניהול, אבטחה ועדכון הדשבורד הפיננסי
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
          תשובות מפורטות והנחיות מעשיות לארבעת הנושאים המרכזיים שהוגדרו: תמונת המצב והמגמות, אבטחת מידע והחצנה לגישה מכל מקום, מנגנון עדכניות הנתונים מהקובץ, וביצוע שינויים בטוחים בתצוגה ללא פגיעה במערכת.
        </p>
      </div>

      {/* 4 Topic Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Section 1: Dashboard & Insights */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">
                1. הצגת נתונים, מגמות, השוואות ו-Call to Action
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>תמונת מצב נוכחית:</strong> כרטיסי KPI המציגים הכנסות, הוצאות, מאזן נטו, שיעור חיסכון וחלוקה בין הוצאות קבועות למשתנות.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>מגמות לאורך זמן:</strong> גרפים אינטראקטיביים עם תצוגות חודשיות, השוואת הכנסות מול הוצאות ותזרים נטו מצטבר.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>השוואת מימדים:</strong> השוואה ישירה בין שלי, אבי ועו״ש משותף, כולל מעקב העברות P2P (ביט/פייבוקס) והוצאות חו״ל.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>תובנות ו-Action:</strong> זיהוי מנויים כפולים, איתור חריגות וסימון עסקאות הממתינות לסיווג ידני.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 2: Security & External Access */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">
                2. החצנת הדשבורד ואבטחת מידע
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>הצפנת קצה-לקצה (HTTPS/TLS):</strong> כל התעבורה מאובטחת אוטומטית בהצפנת SSL/TLS בתקן בנקאי.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>הגנת PIN ופרטיות:</strong> מנגנון נעילה מובנה ומצב הסתרת סכומים (Privacy Mode) למניעת הצצה ממכשירים משותפים.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>מיסוך כרטיסים (Masking):</strong> כרטיסי האשראי מזוהים לפי 4 ספרות בלבד ללא פרטי זיהוי רגישים נוספים.
                </span>
              </li>
            </ul>
          </div>
          <button
            onClick={onOpenSecurityModal}
            className="mt-4 w-full py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>פתח פאנל אבטחה והגדרת PIN</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Section 3: Data Freshness & Sync */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <RefreshCw className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">
                3. עדכניות הנתונים: סנכרון חי מקבצים
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>טעינה מיידית:</strong> הדשבורד מפענח קבצי CSV חדשים מיידית (Client-Side Parsing) ומחשב את כל המדדים בזמן אמת.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>שמירה מקומית (Persistence):</strong> נתונים וסיווגים שנערכו נשמרים בדפדפן המקומי שלכם ולא הולכים לאיבוד ברענון.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>בדיקת תקינות ואימות:</strong> המערכת מזהה שורות חסרות או שגויות ומציגה התראה ברורה לפני עדכון.
                </span>
              </li>
            </ul>
          </div>
          <button
            onClick={onOpenSyncModal}
            className="mt-4 w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>פתח מרכז סנכרון והעלאת קובץ</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Section 4: Display Updates & Safe Deployment */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <GitBranch className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">
                4. שינויים בתצוגה: שדרוג בטוח ללא השבתה
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>סביבת Staging / Dev נפרדת:</strong> ביצוע שינויים ובדיקות בסביבת הפיתוח בנפרד מקישור ה-Shared הציבורי.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>תאימות סכמה לאחור:</strong> תמיכה אוטומטית בעמודות חסרות/חדשות בקובצי ה-CSV מבלי לשבור גרפים קיימים.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Feature Flags / מתגים:</strong> הוספת תכונות חדשות במצב מודולרי שניתן להפעיל/לכבות בקלות.
                </span>
              </li>
            </ul>
          </div>
          <button
            onClick={onOpenCustomizerModal}
            className="mt-4 w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>פתח פאנל התאמת רכיבי תצוגה</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
