import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, FilterState, FilterOwner, FilterDirection } from './types';
import { parseCsvToTransactions, INITIAL_CSV_RAW } from './data/rawCsvData';
import {
  filterTransactions,
  calculateMonthlySummaries,
  calculateCategorySummaries,
} from './utils/financeCalculations';
import { Header } from './components/Header';
import { KpiCards } from './components/KpiCards';
import { TrendCharts } from './components/TrendCharts';
import { CategoryBreakdown } from './components/CategoryBreakdown';
import { ComparisonView } from './components/ComparisonView';
import { InsightsAndActions } from './components/InsightsAndActions';
import { TransactionsTable } from './components/TransactionsTable';
import { ComprehensiveGuideView } from './components/ComprehensiveGuideView';
import { AiFinancialAdvisor } from './components/AiFinancialAdvisor';
import { DataSyncModal } from './components/DataSyncModal';
import { SecurityGuideModal } from './components/SecurityGuideModal';
import { DisplayCustomizerModal } from './components/DisplayCustomizerModal';
import { Lock, KeyRound, Sparkles } from 'lucide-react';

const STORAGE_KEY_TXS = 'sheli_avi_finance_txs_v5';
const STORAGE_KEY_PIN = 'sheli_avi_finance_pin';

export default function App() {
  // 1. Data state
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const defaultData = parseCsvToTransactions(INITIAL_CSV_RAW);
    try {
      const cached = localStorage.getItem(STORAGE_KEY_TXS);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length >= defaultData.length) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load cached transactions', e);
    }
    return defaultData;
  });

  // 2. Navigation & UI state
  const [activeTab, setActiveTab] = useState<'overview' | 'comparison' | 'actions' | 'transactions' | 'guide'>('overview');
  const [isPrivacyMode, setIsPrivacyMode] = useState<boolean>(false);

  // 3. Security PIN state
  const [pinCode, setPinCode] = useState<string>(() => localStorage.getItem(STORAGE_KEY_PIN) || '');
  const [isLocked, setIsLocked] = useState<boolean>(() => Boolean(localStorage.getItem(STORAGE_KEY_PIN)));
  const [enteredPin, setEnteredPin] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);

  // 4. Modals state
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [isCustomizerModalOpen, setIsCustomizerModalOpen] = useState(false);

  // 5. Display Widget Toggles (Customization)
  const [showKpis, setShowKpis] = useState(true);
  const [showTrends, setShowTrends] = useState(true);
  const [showCategories, setShowCategories] = useState(true);

  // 6. Filtering state
  const [categoryMode, setCategoryMode] = useState<'all_debits' | 'living_only' | 'investments_only'>('living_only');
  const [filters, setFilters] = useState<FilterState>({
    owner: 'all',
    selectedMonth: 'all',
    category: 'all',
    subCategory: 'all',
    direction: 'all',
    fixed: 'all',
    searchQuery: '',
    onlyUnclassified: false,
  });

  // Save transactions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(transactions));
    } catch (e) {
      console.error('Failed to save transactions to localStorage', e);
    }
  }, [transactions]);

  // Save PIN to localStorage
  const handleUpdatePin = (newPin: string) => {
    setPinCode(newPin);
    if (newPin) {
      localStorage.setItem(STORAGE_KEY_PIN, newPin);
    } else {
      localStorage.removeItem(STORAGE_KEY_PIN);
      setIsLocked(false);
    }
  };

  // Unlock check
  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredPin === pinCode) {
      setIsLocked(false);
      setPinError(false);
      setEnteredPin('');
    } else {
      setPinError(true);
    }
  };

  // Filtered dataset
  const filteredTransactions = useMemo(() => {
    return filterTransactions(transactions, filters);
  }, [transactions, filters]);

  // Monthly and Category Computations
  const monthlyData = useMemo(() => {
    // For trends, calculate across owner filter but keep all months
    const ownerFiltered = transactions.filter((tx) => {
      if (filters.owner === 'shelly' && !tx.accountOwner.includes('שלי')) return false;
      if (filters.owner === 'avi' && !tx.accountOwner.includes('אבי')) return false;
      if (filters.owner === 'joint' && !tx.accountOwner.includes('משותף')) return false;
      return true;
    });
    return calculateMonthlySummaries(ownerFiltered);
  }, [transactions, filters.owner]);

  const categorySummaries = useMemo(() => {
    return calculateCategorySummaries(filteredTransactions, categoryMode);
  }, [filteredTransactions, categoryMode]);

  // KPI Calculations
  const kpiData = useMemo(() => {
    let income = 0;
    let expense = 0;
    let investments = 0;
    let fixed = 0;
    let variable = 0;
    let shelly = 0;
    let avi = 0;
    let unclassifiedCount = 0;
    let unclassifiedAmount = 0;

    filteredTransactions.forEach((tx) => {
      if (tx.direction === 'זיכוי') {
        income += tx.amount;
      } else if (tx.category === 'השקעות') {
        investments += tx.amount;
        if (tx.isFixed) fixed += tx.amount;
        else variable += tx.amount;

        if (tx.accountOwner.includes('שלי')) shelly += tx.amount;
        else if (tx.accountOwner.includes('אבי')) avi += tx.amount;
      } else {
        expense += tx.amount;
        if (tx.isFixed) fixed += tx.amount;
        else variable += tx.amount;

        if (tx.accountOwner.includes('שלי')) shelly += tx.amount;
        else if (tx.accountOwner.includes('אבי')) avi += tx.amount;
      }

      if (tx.category === 'לסיווג ידני') {
        unclassifiedCount += 1;
        unclassifiedAmount += tx.amount;
      }
    });

    const totalOutgoing = expense + investments;

    return {
      income,
      expense,
      investments,
      totalOutgoing,
      net: income - totalOutgoing,
      netBeforeInvestments: income - expense,
      fixed,
      variable,
      shelly,
      avi,
      unclassifiedCount,
      unclassifiedAmount,
    };
  }, [filteredTransactions]);

  // Available metadata lists for filters
  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    transactions.forEach((t) => {
      if (t.category) set.add(t.category);
    });
    return Array.from(set).sort();
  }, [transactions]);

  const availableMonths = useMemo(() => {
    const set = new Set<string>();
    transactions.forEach((t) => {
      if (t.budgetMonth) set.add(t.budgetMonth);
    });
    return Array.from(set).sort();
  }, [transactions]);

  // Inline category update
  const handleUpdateCategory = (txId: string, newCategory: string, newSubCategory?: string) => {
    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id === txId) {
          return {
            ...tx,
            category: newCategory,
            subCategory: newSubCategory !== undefined ? newSubCategory : tx.subCategory,
          };
        }
        return tx;
      })
    );
  };

  // PIN Lock Screen
  if (isLocked) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4">
        <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 max-w-sm w-full shadow-2xl text-center">
          <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-xl flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold mb-1 text-white">דשבורד פיננסי מאובטח</h2>
          <p className="text-xs text-slate-400 mb-6">הזן את קוד ה-PIN של שלי ואבי לפתיחה</p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              maxLength={6}
              autoFocus
              placeholder="••••"
              value={enteredPin}
              onChange={(e) => {
                setEnteredPin(e.target.value);
                setPinError(false);
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-center text-xl tracking-widest text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
            />
            {pinError && (
              <p className="text-xs text-rose-400 font-medium">קוד שגוי. נסה שוב.</p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors shadow-lg"
            >
              פתיחת הדשבורד
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedOwner={filters.owner}
        setSelectedOwner={(owner: FilterOwner) => setFilters((prev) => ({ ...prev, owner }))}
        onOpenSyncModal={() => setIsSyncModalOpen(true)}
        onOpenSecurityModal={() => setIsSecurityModalOpen(true)}
        onOpenCustomizerModal={() => setIsCustomizerModalOpen(true)}
        isPrivacyMode={isPrivacyMode}
        setIsPrivacyMode={setIsPrivacyMode}
        totalTransactionsCount={transactions.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Period & Methodology Filter Bar */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">סינון תקופה:</span>
                  <select
                    value={filters.selectedMonth}
                    onChange={(e) => setFilters((prev) => ({ ...prev, selectedMonth: e.target.value }))}
                    className="text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">📅 כל השנה (מצטבר {availableMonths.length} חודשים)</option>
                    {availableMonths.map((m) => (
                      <option key={m} value={m}>
                        חודש {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">שיוך:</span>
                  <select
                    value={filters.owner}
                    onChange={(e) => setFilters((prev) => ({ ...prev, owner: e.target.value as FilterOwner }))}
                    className="text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">👥 כל החשבונות והכרטיסים</option>
                    <option value="shelly">👩 שלי (אשראי 3479, 8564)</option>
                    <option value="avi">👨 אבי (אשראי 0732)</option>
                    <option value="joint">🏦 עו״ש משותף והוראות קבע</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">סוג תזרים:</span>
                  <select
                    value={filters.direction}
                    onChange={(e) => setFilters((prev) => ({ ...prev, direction: e.target.value as FilterDirection }))}
                    className="text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">📊 הכל (הכנסות + הוצאות + השקעות)</option>
                    <option value="expense">🛍️ הוצאות שוטפות בלבד (אשראי/עו״ש)</option>
                    <option value="investment">💼 השקעות וחיסכון בלבד (אקסלנס)</option>
                    <option value="income">💰 הכנסות בלבד</option>
                  </select>
                </div>
              </div>

              {/* Data Transparency & Methodology Button */}
              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => setIsSecurityModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-lg font-medium transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  לפי מה מחושבות ההוצאות? (מתודולוגיה ושקיפות)
                </button>
              </div>
            </div>

            {/* KPI Summary Cards */}
            {showKpis && (
              <KpiCards
                totalIncome={kpiData.income}
                livingExpense={kpiData.expense}
                totalInvestments={kpiData.investments}
                totalExpense={kpiData.totalOutgoing}
                netBalance={kpiData.net}
                netBeforeInvestments={kpiData.netBeforeInvestments}
                fixedExpense={kpiData.fixed}
                variableExpense={kpiData.variable}
                shellyExpense={kpiData.shelly}
                aviExpense={kpiData.avi}
                unclassifiedCount={kpiData.unclassifiedCount}
                unclassifiedAmount={kpiData.unclassifiedAmount}
                isPrivacyMode={isPrivacyMode}
                selectedPeriodName={filters.selectedMonth === 'all' ? 'שנתי מצטבר' : filters.selectedMonth}
              />
            )}

            {/* Trends Chart & Categories */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {showTrends && (
                <div className="lg:col-span-7">
                  <TrendCharts
                    monthlyData={monthlyData}
                    isPrivacyMode={isPrivacyMode}
                    selectedMonthFilter={filters.selectedMonth}
                    onSelectMonth={(month) => setFilters((prev) => ({ ...prev, selectedMonth: month }))}
                  />
                </div>
              )}

              {showCategories && (
                <div className={showTrends ? 'lg:col-span-5' : 'lg:col-span-12'}>
                  <CategoryBreakdown
                    categories={categorySummaries}
                    isPrivacyMode={isPrivacyMode}
                    selectedCategory={filters.category}
                    onSelectCategory={(cat) => setFilters((prev) => ({ ...prev, category: cat }))}
                    categoryMode={categoryMode}
                    setCategoryMode={setCategoryMode}
                  />
                </div>
              )}
            </div>

            {/* AI Advisor Card */}
            <AiFinancialAdvisor transactions={filteredTransactions} isPrivacyMode={isPrivacyMode} />
          </div>
        )}

        {/* COMPARISON TAB */}
        {activeTab === 'comparison' && (
          <ComparisonView transactions={transactions} isPrivacyMode={isPrivacyMode} />
        )}

        {/* ACTIONS & INSIGHTS TAB */}
        {activeTab === 'actions' && (
          <InsightsAndActions
            transactions={transactions}
            onFilterUnclassified={() => {
              setFilters((prev) => ({ ...prev, onlyUnclassified: true, category: 'all' }));
              setActiveTab('transactions');
            }}
            onFilterCategory={(cat: string) => {
              setFilters((prev) => ({ ...prev, category: cat, onlyUnclassified: false }));
              setActiveTab('transactions');
            }}
            isPrivacyMode={isPrivacyMode}
          />
        )}

        {/* TRANSACTIONS DRILL-DOWN TAB */}
        {activeTab === 'transactions' && (
          <TransactionsTable
            transactions={filteredTransactions}
            filters={filters}
            setFilters={setFilters}
            availableCategories={availableCategories}
            availableMonths={availableMonths}
            isPrivacyMode={isPrivacyMode}
            onUpdateCategory={handleUpdateCategory}
          />
        )}

        {/* COMPREHENSIVE GUIDE & ANSWERS TAB */}
        {activeTab === 'guide' && (
          <ComprehensiveGuideView
            onOpenSyncModal={() => setIsSyncModalOpen(true)}
            onOpenSecurityModal={() => setIsSecurityModalOpen(true)}
            onOpenCustomizerModal={() => setIsCustomizerModalOpen(true)}
          />
        )}
      </main>

      {/* Modals */}
      <DataSyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        onUpdateTransactions={(newTxs) => setTransactions(newTxs)}
        currentCount={transactions.length}
      />

      <SecurityGuideModal
        isOpen={isSecurityModalOpen}
        onClose={() => setIsSecurityModalOpen(false)}
        pinCode={pinCode}
        setPinCode={handleUpdatePin}
      />

      <DisplayCustomizerModal
        isOpen={isCustomizerModalOpen}
        onClose={() => setIsCustomizerModalOpen(false)}
        showKpis={showKpis}
        setShowKpis={setShowKpis}
        showTrends={showTrends}
        setShowTrends={setShowTrends}
        showCategories={showCategories}
        setShowCategories={setShowCategories}
      />

      {/* Clean Minimalist Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white px-6 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-800">עוזר פיננסי משפחתי</span>
          <span>•</span>
          <span>שלי & אבי יוניצמן</span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <button onClick={() => setIsSecurityModalOpen(true)} className="hover:text-slate-900 transition-colors">
            אבטחה והחצנה
          </button>
          <button onClick={() => setIsSyncModalOpen(true)} className="hover:text-slate-900 transition-colors">
            עדכניות הנתונים
          </button>
          <button onClick={() => setIsCustomizerModalOpen(true)} className="hover:text-slate-900 transition-colors">
            ניהול תצוגה
          </button>
        </div>
      </footer>
    </div>
  );
}
