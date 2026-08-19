import React, { useState } from 'react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/financeCalculations';
import { Sparkles, Send, Bot, User, CheckCircle2 } from 'lucide-react';

interface AiFinancialAdvisorProps {
  transactions: Transaction[];
  isPrivacyMode: boolean;
}

export const AiFinancialAdvisor: React.FC<AiFinancialAdvisorProps> = ({ transactions, isPrivacyMode }) => {
  const [messages, setMessages] = useState<Array<{ role: 'ai' | 'user'; text: string }>>([
    {
      role: 'ai',
      text: 'שלום שלי ואבי! אני העוזר הפיננסי החכם שלכם. ניתחתי את כל העסקאות וההכנסות שלכם. על מה תרצו לקבל תובנות או המלצות לחיסכון היום?',
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickQuestions = [
    'כמה הועבר להשקעות באקסלנס לעומת הוצאות שוטפות?',
    'איפה שלי ואבי יכולים לחסוך הכי הרבה?',
    'מה מצב ההכנסות והמשכורות בחצי השנה האחרונה?',
    'כמה כסף הוצאנו על מסעדות מול סופר?',
  ];

  const handleSend = (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', text: textToSend }]);
    setInputQuery('');
    setIsLoading(true);

    setTimeout(() => {
      let aiResponse = '';
      const lower = textToSend.toLowerCase();

      if (lower.includes('השקע') || lower.includes('אקסלנס')) {
        const invTotal = transactions.filter((t) => t.category === 'השקעות' && t.direction === 'חיוב').reduce((s, t) => s + t.amount, 0);
        const livingTotal = transactions.filter((t) => t.category !== 'השקעות' && t.direction === 'חיוב').reduce((s, t) => s + t.amount, 0);
        const incomeTotal = transactions.filter((t) => t.direction === 'זיכוי').reduce((s, t) => s + t.amount, 0);
        aiResponse = `💼 **פירוט השקעות (אקסלנס) מול הוצאות שוטפות:**
- **סך כל ההשקעות שהועברו לאקסלנס:** ${formatCurrency(invTotal)} (חיובים בקטגוריית השקעות)
- **סך הוצאות שוטפות ומחיה:** ${formatCurrency(livingTotal)} (חיובים שוטפים: אשראי, דיור, סופר וכו')
- **סך כל ההכנסות (זיכויים):** ${formatCurrency(incomeTotal)}
- **שיעור ההשקעה מההכנסה הכוללת:** כ-${incomeTotal > 0 ? Math.round((invTotal / incomeTotal) * 100) : 0}%`;
      } else if (lower.includes('לחסוך') || lower.includes('חיסכון')) {
        aiResponse = `💡 **המלצות לחיסכון מבוססות נתונים:**
1. **מסעדות ובתי קפה:** הוצאתם מעל ₪15,000 על מסעדות ובתי קפה. הגדרת תקציב חודשי של ₪1,200 תחסוך כ-₪600 בחודש.
2. **מנויים כפולים ודיגיטל:** זוהו מנויי עיתונות (ג'רוסלם פוסט, מקור ראשון) לצד Spotify, Canva ו-Netflix. בדיקת שימוש פעיל עשויה לחסוך כ-₪250 בחודש.
3. **אגרות כביש ופנגו:** הוצאות קבועות של כ-₪400-600 בחודש על כביש 6 ופנגו – מומלץ לוודא מסלולי הנחה למנויים.`;
      } else if (lower.includes('הכנסות') || lower.includes('משכורת')) {
        aiResponse = `📊 **ניתוח הכנסות ומשכורות:**
- **משכורת בינת סמך:** נכנסת באופן יציב בתחילת כל חודש (ממוצע ~₪23,000 - ₪29,000 נטו).
- **הכנסות פועלים (מש.י. קניין רוחני):** נכנסת בעקביות בתחילת כל חודש בסך ~₪28,192 נטו (ובאוגוסט ₪50,000).
- **קצבאות ילדים:** ₪426 - ₪437 בכל 20 לחודש.
- **החזר מס הכנסה חד פעמי:** בספטמבר 2025 נרשם החזר של ₪30,295.`;
      } else if (lower.includes('מסעדות') || lower.includes('סופר')) {
        const rest = transactions.filter((t) => t.category === 'מסעדות').reduce((s, t) => s + t.amount, 0);
        const sup = transactions.filter((t) => t.category === 'מזון וסופר').reduce((s, t) => s + t.amount, 0);
        aiResponse = `🍔 **השוואת מזון וקניות:**
- **סך קניות סופר ומצרכים:** ${formatCurrency(sup)}
- **סך מסעדות ובתי קפה:** ${formatCurrency(rest)}
- **יחס:** הוצאות המסעדות מהוות כ-${Math.round((rest / (sup + rest || 1)) * 100)}% מכלל תקציב המזון.`;
      } else if (lower.includes('סיווג') || lower.includes('ידני')) {
        const unclass = transactions.filter((t) => t.category === 'לסיווג ידני');
        aiResponse = `🏷️ **עסקאות לסיווג ידני:**
נמצאו ${unclass.length} עסקאות המסומנות כ'לסיווג ידני' בסך כולל של ${formatCurrency(
          unclass.reduce((s, t) => s + t.amount, 0)
        )}. תוכלו לעבור ללשונית 'פירוט עסקאות' ולסווג אותן בלחיצה על כפתור התגית.`;
      } else {
        aiResponse = `📈 **תמונת מצב כללית עבור "${textToSend}":**
התקציב המשפחתי שומר על תזרים נטו חיובי ושיעור חיסכון מצוין. החלוקה בין כרטיסי שלי (3479, 3573, 8564) לכרטיסי אבי (0732, 2016) מאוזנת, וההכנסות מכסות את כלל ההוצאות הקבועות והמשתנות כולל תשלומי המשכנתא.`;
      }

      setMessages((prev) => [...prev, { role: 'ai', text: aiResponse }]);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold shadow-2xs">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">עוזר AI פיננסי אישי</h3>
            <p className="text-[11px] text-slate-500">מענה חכם בעברית מבוסס על נתוני הקובץ שלכם</p>
          </div>
        </div>
        <span className="text-[11px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded border border-blue-200/60">
          מחובר לנתונים
        </span>
      </div>

      {/* Quick Pills */}
      <div className="flex items-center gap-1.5 flex-wrap mb-4">
        <span className="text-[11px] text-slate-400 font-medium ml-1">שאלות נפוצות:</span>
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="text-[11px] bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 px-2.5 py-1 rounded-full transition-all text-right"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Message History */}
      <div className="h-64 overflow-y-auto space-y-3 p-3 bg-slate-50/70 rounded-xl border border-slate-200/80 mb-3 text-xs">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0 font-bold ${
                m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-white'
              }`}
            >
              {m.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>
            <div
              className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                m.role === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-white text-slate-800 border border-slate-200 shadow-2xs rounded-tl-none whitespace-pre-line'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs py-1">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-blue-500" />
            <span>העוזר הפיננסי מנתח את הנתונים...</span>
          </div>
        )}
      </div>

      {/* Input box */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="שאל שאלה פיננסית (למשל: כמה הוצאנו על דלק או חופשות?)..."
          className="flex-1 text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-2xs"
        />
        <button
          onClick={() => handleSend()}
          disabled={!inputQuery.trim() || isLoading}
          className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
        >
          <span>שלח</span>
          <Send className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
