import React, { useState } from 'react';
import { Transaction } from '../types';
import { parseCsvToTransactions, INITIAL_CSV_RAW } from '../data/rawCsvData';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, RefreshCw, X, Download } from 'lucide-react';

interface DataSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateTransactions: (newTxs: Transaction[]) => void;
  currentCount: number;
}

export const DataSyncModal: React.FC<DataSyncModalProps> = ({
  isOpen,
  onClose,
  onUpdateTransactions,
  currentCount,
}) => {
  const [csvInput, setCsvInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  if (!isOpen) return null;

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        if (!text) throw new Error('הקובץ ריק');
        const parsed = parseCsvToTransactions(text);
        if (parsed.length === 0) throw new Error('לא נמצאו שורות תקינות בקובץ');
        onUpdateTransactions(parsed);
        setStatusMessage({
          type: 'success',
          text: `הקובץ עודכן בהצלחה! נטענו ${parsed.length} תנועות חדשות לדשבורד.`,
        });
      } catch (err: any) {
        setStatusMessage({
          type: 'error',
          text: `שגיאה בפענוח הקובץ: ${err.message || 'ודא שמבנה ה-CSV תקין'}`,
        });
      }
    };
    reader.readAsText(file, 'UTF-8');
  };

  const handleTextParse = () => {
    try {
      if (!csvInput.trim()) throw new Error('נא להדביק תוכן CSV');
      const parsed = parseCsvToTransactions(csvInput);
      if (parsed.length === 0) throw new Error('לא זוהו שורות תקפות');
      onUpdateTransactions(parsed);
      setStatusMessage({
        type: 'success',
        text: `הנתונים עודכנו בהצלחה! ${parsed.length} תנועות פעילות.`,
      });
      setCsvInput('');
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: `שגיאה: ${err.message}`,
      });
    }
  };

  const handleResetToDefault = () => {
    const original = parseCsvToTransactions(INITIAL_CSV_RAW);
    onUpdateTransactions(original);
    setStatusMessage({
      type: 'success',
      text: 'הנתונים אופסו לקובץ המקור המקורי.',
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <UploadCloud className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">סנכרון ועדכון נתוני הקובץ</h3>
              <p className="text-xs text-slate-500">
                טעינת קובץ נתונים מעודכן (הדשבורד יתעדכן מיידית)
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
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-700">
          {/* Status banner */}
          {statusMessage && (
            <div
              className={`p-3 rounded-lg flex items-center gap-2 border font-medium ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border-rose-200'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          {/* Explanation Box (Answers Question 3) */}
          <div className="bg-blue-50/70 p-3.5 rounded-xl border border-blue-200/80">
            <h4 className="font-bold text-blue-900 mb-1 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              כיצד עובד מנגנון עדכניות הנתונים?
            </h4>
            <p className="text-blue-800 leading-relaxed">
              הדשבורד מחובר למנוע פענוח חי. ברגע שמעלים קובץ CSV מעודכן (מדפי פירוט בנק/אשראי חדשים), כל ה-KPIs, המגמות, ההשוואות והפילוחים מחושבים מחדש אוטומטית ונשמרים בזיכרון המקומי בדפדפן (LocalStorage).
            </p>
          </div>

          {/* Drag & Drop Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragOver(false);
              if (e.dataTransfer.files?.[0]) {
                handleFileUpload(e.dataTransfer.files[0]);
              }
            }}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
              isDragOver
                ? 'border-blue-500 bg-blue-50/50'
                : 'border-slate-300 hover:border-blue-400 bg-slate-50/50'
            }`}
          >
            <UploadCloud className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="font-bold text-slate-800 mb-1">גרור לכאן קובץ CSV מעודכן</p>
            <p className="text-slate-500 text-[11px] mb-3">או בחר קובץ מהמחשב/טלפון</p>
            <label className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg cursor-pointer inline-block shadow-sm transition-colors">
              בחר קובץ
              <input
                type="file"
                accept=".csv,.txt"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFileUpload(e.dataTransfer?.files?.[0] || e.target.files[0]);
                }}
              />
            </label>
          </div>

          {/* Paste CSV Text Alternative */}
          <div>
            <label className="font-bold text-slate-800 block mb-1">או הדבק שורות CSV ישירות:</label>
            <textarea
              value={csvInput}
              onChange={(e) => setCsvInput(e.target.value)}
              placeholder="תאריך,חודש תקציבי,קובץ מקור,שורת מקור,סוג מקור,בעל חשבון,4 ספרות,בית עסק,תיאור,סכום,כיוון,קטגוריה..."
              className="w-full h-24 p-2.5 font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            ></textarea>
            <button
              onClick={handleTextParse}
              disabled={!csvInput.trim()}
              className="mt-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 disabled:opacity-40 text-white font-semibold rounded-md transition-colors"
            >
              עדכן נתונים מהטקסט
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <button
            onClick={handleResetToDefault}
            className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            איפוס לנתוני ברירת המחדל
          </button>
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
