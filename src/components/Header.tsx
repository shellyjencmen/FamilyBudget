import React from 'react';
import { FilterOwner } from '../types';
import { ShieldCheck, RefreshCw, Sliders, Lock, Unlock, Database, HelpCircle } from 'lucide-react';

interface HeaderProps {
  activeTab: 'overview' | 'comparison' | 'actions' | 'transactions' | 'guide';
  setActiveTab: (tab: 'overview' | 'comparison' | 'actions' | 'transactions' | 'guide') => void;
  selectedOwner: FilterOwner;
  setSelectedOwner: (owner: FilterOwner) => void;
  onOpenSyncModal: () => void;
  onOpenSecurityModal: () => void;
  onOpenCustomizerModal: () => void;
  isPrivacyMode: boolean;
  setIsPrivacyMode: React.Dispatch<React.SetStateAction<boolean>>;
  totalTransactionsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  selectedOwner,
  setSelectedOwner,
  onOpenSyncModal,
  onOpenSecurityModal,
  onOpenCustomizerModal,
  isPrivacyMode,
  setIsPrivacyMode,
  totalTransactionsCount,
}) => {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between px-6 py-3.5 bg-white border-b border-slate-200 shadow-sm shrink-0 gap-4">
      {/* Brand logo & Title */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm">
            ₪
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-tight">
                עוזר פיננסי משפחתי
              </h1>
              <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded border border-blue-200/60">
                שלי & אבי
              </span>
            </div>
            <p className="text-xs text-slate-500">
              דשבורד תקציב, מגמות ותובנות ({totalTransactionsCount} תנועות מעובדות)
            </p>
          </div>
        </div>

        {/* Quick mobile buttons */}
        <div className="flex md:hidden items-center gap-1.5">
          <button
            onClick={() => setIsPrivacyMode(!isPrivacyMode)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            title="מצב פרטיות (הסתרת סכומים)"
          >
            {isPrivacyMode ? <Lock className="w-4 h-4 text-amber-600" /> : <Unlock className="w-4 h-4" />}
          </button>
          <button
            onClick={onOpenSyncModal}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            title="עדכון וסנכרון נתונים"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <nav className="flex bg-slate-100 p-1 rounded-lg border border-slate-200/80 overflow-x-auto max-w-full">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
            activeTab === 'overview'
              ? 'bg-white shadow-sm text-slate-900 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          מבט על ומגמות
        </button>
        <button
          onClick={() => setActiveTab('comparison')}
          className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
            activeTab === 'comparison'
              ? 'bg-white shadow-sm text-slate-900 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          השוואת מימדים (שלי מול אבי)
        </button>
        <button
          onClick={() => setActiveTab('actions')}
          className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
            activeTab === 'actions'
              ? 'bg-white shadow-sm text-slate-900 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          תובנות ו-Call to Action
        </button>
        <button
          onClick={() => setActiveTab('transactions')}
          className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
            activeTab === 'transactions'
              ? 'bg-white shadow-sm text-slate-900 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          פירוט עסקאות
        </button>
        <button
          onClick={() => setActiveTab('guide')}
          className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
            activeTab === 'guide'
              ? 'bg-white shadow-sm text-slate-900 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          מדריך: אבטחה, עדכון ושינויים
        </button>
      </nav>

      {/* Account Owner Filter & Quick Controls */}
      <div className="hidden md:flex items-center gap-3">
        {/* Owner Selector */}
        <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200/80">
          <span className="text-xs text-slate-500 font-medium px-2">חשבון:</span>
          <select
            value={selectedOwner}
            onChange={(e) => setSelectedOwner(e.target.value as FilterOwner)}
            aria-label="בחר חשבון לסינון"
            className="text-xs font-semibold bg-white border border-slate-200 rounded-md px-2.5 py-1 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-2xs"
          >
            <option value="all">משפחתי מלא (שלי + אבי + משותף)</option>
            <option value="shelly">שלי יוניצמן (אשראי)</option>
            <option value="avi">אבי יוניצמן (אשראי)</option>
            <option value="joint">עו״ש משותף (בנק)</option>
          </select>
        </div>

        <div className="h-6 w-px bg-slate-200 mx-1"></div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPrivacyMode(!isPrivacyMode)}
            className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors border ${
              isPrivacyMode
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
            title={isPrivacyMode ? 'מצב פרטיות פעיל - סכומים מטושטשים' : 'הפעל מצב פרטיות'}
          >
            {isPrivacyMode ? <Lock className="w-3.5 h-3.5 text-amber-600" /> : <Unlock className="w-3.5 h-3.5" />}
            <span className="hidden lg:inline">{isPrivacyMode ? 'מוסתר' : 'גלוי'}</span>
          </button>

          <button
            onClick={onOpenSyncModal}
            className="px-2.5 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-2xs transition-colors"
            title="עדכון קובץ CSV / סנכרון נתונים"
          >
            <Database className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden lg:inline">סנכרון קובץ</span>
          </button>

          <button
            onClick={onOpenSecurityModal}
            className="px-2.5 py-1.5 bg-slate-900 text-white hover:bg-slate-800 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-2xs transition-colors"
            title="אבטחת מידע והחצנה"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden lg:inline">אבטחה</span>
          </button>
        </div>
      </div>
    </header>
  );
};
