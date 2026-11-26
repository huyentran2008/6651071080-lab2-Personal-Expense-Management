import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { IncomeExpenseChart, CategoryChart, DonutChart } from '../components/Charts';
import { formatCurrency } from '../utils';

function getMonthKey(dateStr: string) {
  return dateStr.slice(0, 7); // YYYY-MM
}

function formatMonthLabel(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });
}

function shiftMonth(ym: string, delta: number) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  const yy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${yy}-${mm}`;
}

export function DashboardPage() {
  const { transactions } = useTransactions();
  const now = new Date();
  const currentYm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const [selectedMonth, setSelectedMonth] = useState(currentYm);

  const monthTransactions = useMemo(
    () => transactions.filter((t) => getMonthKey(t.date) === selectedMonth),
    [transactions, selectedMonth]
  );

  const stats = useMemo(() => {
    const income = monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);
    const expense = monthTransactions
      .filter((t) => t.type === 'expense' && t.category !== 'Cho heo ăn')
      .reduce((s, t) => s + t.amount, 0);
    const savings = monthTransactions
      .filter((t) => t.category === 'Cho heo ăn')
      .reduce((s, t) => s + t.amount, 0);
    return { income, expense, savings, balance: income - expense - savings };
  }, [monthTransactions]);

  const recent = useMemo(
    () =>
      [...monthTransactions]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 5),
    [monthTransactions]
  );

  const availableMonths = useMemo(() => {
    const set = new Set(transactions.map((t) => getMonthKey(t.date)));
    set.add(currentYm);
    return Array.from(set).sort().reverse();
  }, [transactions, currentYm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Tổng quan thu chi trong tháng
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Theo dõi tình hình tài chính theo từng tháng
          </p>
        </div>

        {/* Month selector */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedMonth((m) => shiftMonth(m, -1))}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Tháng trước"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="input-field py-2 min-w-[160px] text-center font-medium capitalize"
            aria-label="Chọn tháng"
          >
            {availableMonths.map((ym) => (
              <option key={ym} value={ym}>
                {formatMonthLabel(ym)}
              </option>
            ))}
            {/* Ensure current selection is always present even if no data */}
            {!availableMonths.includes(selectedMonth) && (
              <option value={selectedMonth}>{formatMonthLabel(selectedMonth)}</option>
            )}
          </select>

          <button
            type="button"
            onClick={() => setSelectedMonth((m) => shiftMonth(m, 1))}
            disabled={selectedMonth >= currentYm}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Tháng sau"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Thu nhập</p>
          <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            {formatCurrency(stats.income)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Chi tiêu</p>
          <p className="text-xl font-bold text-rose-600 dark:text-rose-400 mt-1">
            {formatCurrency(stats.expense)}
          </p>
        </div>
        <div className="card relative overflow-hidden">
          <div className="absolute top-2 right-2 text-2xl opacity-20" aria-hidden="true">
            🐷
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Cho heo ăn</p>
          <p className="text-xl font-bold text-amber-600 dark:text-amber-400 mt-1">
            {formatCurrency(stats.savings)}
          </p>
          <Link
            to="/savings"
            className="text-xs text-amber-600 dark:text-amber-400 hover:underline mt-1 inline-block focus:outline-none focus:underline"
          >
            Xem chi tiết →
          </Link>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500 dark:text-gray-400">Số dư tháng</p>
          <p
            className={`text-xl font-bold mt-1 ${
              stats.balance >= 0
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {formatCurrency(stats.balance)}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <IncomeExpenseChart transactions={monthTransactions} />
        </div>
        <DonutChart transactions={monthTransactions} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CategoryChart transactions={monthTransactions} />

        {/* Recent transactions of the month */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Giao dịch tháng này
            </h3>
            <Link
              to="/transactions"
              className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 focus:outline-none focus:underline"
            >
              Xem tất cả
            </Link>
          </div>
          <ul className="space-y-3">
            {recent.map((t) => (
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
            {recent.length === 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">
                Chưa có giao dịch trong tháng này
              </p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
