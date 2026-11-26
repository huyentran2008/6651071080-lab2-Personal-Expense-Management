import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Transaction, FilterState } from '../types';
import { Card } from '../components/Card';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { Pagination } from '../components/Pagination';
import { AddTransactionModal } from '../components/AddTransactionModal';
import { IncomeExpenseChart, CategoryChart, DonutChart } from '../components/Charts';
import { useTransactions } from '../hooks/useTransactions';
import { formatCurrency } from '../utils';

const PAGE_SIZE = 6;

const initialFilters: FilterState = {
  search: '',
  category: '',
  type: '',
  minAmount: '',
  maxAmount: '',
  startDate: '',
  endDate: '',
};

export function ListPage() {
  const { transactions, addTransaction } = useTransactions();
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSavingsModalOpen, setIsSavingsModalOpen] = useState(false);

  const categories = useMemo(() => {
    const set = new Set(transactions.map((t) => t.category));
    return Array.from(set).sort();
  }, [transactions]);

  // Chỉ lấy giao dịch thường (không tính "Cho heo ăn") cho danh sách
  const filtered = useMemo(() => {
    let result = transactions.filter((t) => t.category !== 'Cho heo ăn');

    const searchLower = filters.search.trim().toLowerCase();
    if (searchLower) {
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(searchLower) ||
          t.description.toLowerCase().includes(searchLower) ||
          t.category.toLowerCase().includes(searchLower)
      );
    }

    if (filters.category) {
      result = result.filter((t) => t.category === filters.category);
    }

    if (filters.type) {
      result = result.filter((t) => t.type === filters.type);
    }

    if (filters.minAmount) {
      const min = parseFloat(filters.minAmount);
      if (!isNaN(min)) {
        result = result.filter((t) => t.amount >= min);
      }
    }

    if (filters.maxAmount) {
      const max = parseFloat(filters.maxAmount);
      if (!isNaN(max)) {
        result = result.filter((t) => t.amount <= max);
      }
    }

    if (filters.startDate) {
      result = result.filter((t) => t.date >= filters.startDate);
    }

    if (filters.endDate) {
      result = result.filter((t) => t.date <= filters.endDate);
    }

    return result.sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, filters]);

  const transactionPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  // +2 trang đặc biệt: Cho heo ăn + Tổng quan
  const totalPages = transactionPages + 2;

  const pageData = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleSearchChange = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
    setCurrentPage(1);
  }, []);

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  }, []);

  const handleReset = useCallback(() => {
    setFilters(initialFilters);
    setCurrentPage(1);
  }, []);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAdd = (tx: Omit<Transaction, 'id'>) => {
    addTransaction(tx);
    setCurrentPage(1);
  };

  const handleAddSavings = (tx: Omit<Transaction, 'id'>) => {
    addTransaction({
      ...tx,
      category: 'Cho heo ăn',
      type: 'expense',
    });
  };

  // Stats cho trang giao dịch (theo filter)
  const totalIncome = filtered
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = filtered
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // ===== Dữ liệu Cho heo ăn =====
  const savingsTx = useMemo(
    () =>
      transactions
        .filter((t) => t.category === 'Cho heo ăn')
        .sort((a, b) => b.date.localeCompare(a.date)),
    [transactions]
  );
  const totalSavings = savingsTx.reduce((s, t) => s + t.amount, 0);
  const savingsGoal = 10000000;
  const savingsProgress = Math.min((totalSavings / savingsGoal) * 100, 100);

  // ===== Dữ liệu Tổng quan =====
  const overviewStats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === 'expense' && t.category !== 'Cho heo ăn')
      .reduce((s, t) => s + t.amount, 0);
    const savings = transactions
      .filter((t) => t.category === 'Cho heo ăn')
      .reduce((s, t) => s + t.amount, 0);
    return { income, expense, savings, balance: income - expense - savings };
  }, [transactions]);

  const recentAll = useMemo(
    () => [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [transactions]
  );

  // ========== RENDER ==========

  // Trang giao dịch
  const renderTransactionPage = () => (
    <>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Tổng thu nhập</p>
          <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            {formatCurrency(totalIncome)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Tổng chi tiêu</p>
          <p className="text-xl font-bold text-rose-600 dark:text-rose-400 mt-1">
            {formatCurrency(totalExpense)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Số dư</p>
          <p
            className={`text-xl font-bold mt-1 ${
              totalIncome - totalExpense >= 0
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {formatCurrency(totalIncome - totalExpense)}
          </p>
        </div>
      </div>

      <SearchBar value={filters.search} onChange={handleSearchChange} />

      <FilterPanel
        filters={filters}
        categories={categories.filter((c) => c !== 'Cho heo ăn')}
        onChange={handleFilterChange}
        onReset={handleReset}
      />

      {filtered.length === 0 ? (
        <div className="card text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
            Không tìm thấy giao dịch
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Thử thay đổi từ khóa tìm kiếm hoặc điều kiện lọc.
          </p>
          <button type="button" onClick={handleReset} className="btn-primary mt-4">
            Xóa bộ lọc
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Tìm thấy <strong>{filtered.length}</strong> giao dịch
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pageData.map((t) => (
              <Card key={t.id} transaction={t} />
            ))}
          </div>
        </>
      )}
    </>
  );

  // Trang Cho heo ăn
  const renderSavingsPage = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span aria-hidden="true">🐷</span> Cho heo ăn
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Theo dõi tiền tiết kiệm của bạn
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsSavingsModalOpen(true)}
          className="btn-primary inline-flex items-center gap-2 shrink-0"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Bỏ tiền vào heo
        </button>
      </div>

      <div className="card bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-amber-200 dark:border-amber-800">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="text-6xl" aria-hidden="true">
            🐷
          </div>
          <div className="flex-1">
            <p className="text-sm text-amber-700 dark:text-amber-300 font-medium">
              Tổng tiền trong heo
            </p>
            <p className="text-3xl font-bold text-amber-800 dark:text-amber-200 mt-1">
              {formatCurrency(totalSavings)}
            </p>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-amber-700 dark:text-amber-300">
                  Mục tiêu: {formatCurrency(savingsGoal)}
                </span>
                <span className="font-medium text-amber-800 dark:text-amber-200">
                  {Math.round(savingsProgress)}%
                </span>
              </div>
              <div className="h-3 bg-amber-200 dark:bg-amber-900/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${savingsProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          Lịch sử bỏ heo ({savingsTx.length})
        </h3>
        {savingsTx.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-4xl mb-3" aria-hidden="true">
              🐷
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Heo đang đói... Hãy bỏ tiền vào đi!
            </p>
            <button
              type="button"
              onClick={() => setIsSavingsModalOpen(true)}
              className="btn-primary mt-4"
            >
              Bỏ tiền vào heo
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {savingsTx.map((t) => (
              <li key={t.id} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{t.title}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(t.date).toLocaleDateString('vi-VN')}
                    {t.notes ? ` · ${t.notes}` : ''}
                  </p>
                </div>
                <span className="font-semibold text-amber-600 dark:text-amber-400">
                  +{formatCurrency(t.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  // Trang Tổng quan + biểu đồ
  const renderOverviewPage = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <span aria-hidden="true">📊</span> Tổng quan thu chi
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Biểu đồ và thống kê toàn bộ giao dịch
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Thu nhập</p>
          <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            {formatCurrency(overviewStats.income)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Chi tiêu</p>
          <p className="text-xl font-bold text-rose-600 dark:text-rose-400 mt-1">
            {formatCurrency(overviewStats.expense)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Cho heo ăn</p>
          <p className="text-xl font-bold text-amber-600 dark:text-amber-400 mt-1">
            {formatCurrency(overviewStats.savings)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Số dư</p>
          <p
            className={`text-xl font-bold mt-1 ${
              overviewStats.balance >= 0
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {formatCurrency(overviewStats.balance)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <IncomeExpenseChart transactions={transactions} />
        </div>
        <DonutChart transactions={transactions} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CategoryChart transactions={transactions} />

        <div className="card">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            Giao dịch gần đây
          </h3>
          <ul className="space-y-3">
            {recentAll.map((t) => (
              <li key={t.id}>
                <Link
                  to={`/item/${t.id}`}
                  className="flex items-center justify-between gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white truncate">
                      {t.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {t.category} · {new Date(t.date).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  <span
                    className={`font-semibold shrink-0 ${
                      t.type === 'income' || t.category === 'Cho heo ăn'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '-'}
                    {formatCurrency(t.amount)}
                  </span>
                </Link>
              </li>
            ))}
            {recentAll.length === 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400">Chưa có giao dịch</p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header chung */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Quản lý chi tiêu cá nhân
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            {currentPage <= transactionPages
              ? 'Theo dõi thu chi, tìm kiếm và lọc giao dịch'
              : currentPage === transactionPages + 1
                ? 'Trang tiết kiệm – Cho heo ăn'
                : 'Tổng quan & biểu đồ thu chi'}
          </p>
        </div>
        {currentPage <= transactionPages && (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="btn-primary inline-flex items-center gap-2 shrink-0"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Thêm giao dịch
          </button>
        )}
      </div>

      {/* Nội dung theo trang */}
      {currentPage <= transactionPages && renderTransactionPage()}
      {currentPage === transactionPages + 1 && renderSavingsPage()}
      {currentPage === transactionPages + 2 && renderOverviewPage()}

      {/* Phân trang luôn hiện */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        totalItems={filtered.length}
        pageSize={PAGE_SIZE}
        transactionPages={transactionPages}
      />

      {/* Modal thêm giao dịch thường */}
      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAdd}
      />

      {/* Modal bỏ tiền vào heo */}
      <AddTransactionModal
        isOpen={isSavingsModalOpen}
        onClose={() => setIsSavingsModalOpen(false)}
        onSubmit={handleAddSavings}
      />
    </div>
  );
}
