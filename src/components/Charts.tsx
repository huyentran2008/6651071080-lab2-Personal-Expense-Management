import { Transaction } from '../types';
import { formatCurrency } from '../utils';

interface ChartsProps {
  transactions: Transaction[];
}

export function IncomeExpenseChart({ transactions }: ChartsProps) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === 'expense' && t.category !== 'Cho heo ăn')
    .reduce((s, t) => s + t.amount, 0);
  const savings = transactions
    .filter((t) => t.category === 'Cho heo ăn')
    .reduce((s, t) => s + t.amount, 0);

  const max = Math.max(income, expense, savings, 1);
  const bars = [
    { label: 'Thu nhập', value: income, color: 'bg-emerald-500' },
    { label: 'Chi tiêu', value: expense, color: 'bg-rose-500' },
    { label: 'Cho heo ăn', value: savings, color: 'bg-amber-500' },
  ];

  return (
    <div className="card">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Thu - Chi - Tiết kiệm</h3>
      <div className="space-y-4">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">{bar.label}</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatCurrency(bar.value)}
              </span>
            </div>
            <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${bar.color} rounded-full transition-all duration-500`}
                style={{ width: `${(bar.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CategoryChart({ transactions }: ChartsProps) {
  const expenses = transactions.filter(
    (t) => t.type === 'expense' && t.category !== 'Cho heo ăn'
  );

  const byCategory: Record<string, number> = {};
  expenses.forEach((t) => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });

  const entries = Object.entries(byCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const total = entries.reduce((s, [, v]) => s + v, 0) || 1;
  const colors = [
    'bg-primary-500',
    'bg-emerald-500',
    'bg-sky-500',
    'bg-violet-500',
    'bg-amber-500',
    'bg-rose-500',
  ];

  if (entries.length === 0) {
    return (
      <div className="card">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Chi tiêu theo danh mục</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Chưa có dữ liệu chi tiêu</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Chi tiêu theo danh mục</h3>
      <div className="space-y-3">
        {entries.map(([cat, value], i) => (
          <div key={cat}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">{cat}</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatCurrency(value)} ({Math.round((value / total) * 100)}%)
              </span>
            </div>
            <div className="h-2.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${colors[i % colors.length]} rounded-full`}
                style={{ width: `${(value / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DonutChart({ transactions }: ChartsProps) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === 'expense' && t.category !== 'Cho heo ăn')
    .reduce((s, t) => s + t.amount, 0);
  const savings = transactions
    .filter((t) => t.category === 'Cho heo ăn')
    .reduce((s, t) => s + t.amount, 0);

  const total = income + expense + savings || 1;
  const incomePct = (income / total) * 100;
  const expensePct = (expense / total) * 100;
  const savingsPct = (savings / total) * 100;

  // Simple SVG donut
  const r = 40;
  const c = 2 * Math.PI * r;
  const incomeLen = (incomePct / 100) * c;
  const expenseLen = (expensePct / 100) * c;
  const savingsLen = (savingsPct / 100) * c;

  return (
    <div className="card flex flex-col items-center">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4 self-start">Tỷ lệ tổng quan</h3>
      <svg width="140" height="140" viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="12" className="dark:stroke-gray-700" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#10b981"
          strokeWidth="12"
          strokeDasharray={`${incomeLen} ${c - incomeLen}`}
          strokeDashoffset={0}
        />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#f43f5e"
          strokeWidth="12"
          strokeDasharray={`${expenseLen} ${c - expenseLen}`}
          strokeDashoffset={-incomeLen}
        />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#f59e0b"
          strokeWidth="12"
          strokeDasharray={`${savingsLen} ${c - savingsLen}`}
          strokeDashoffset={-(incomeLen + expenseLen)}
        />
      </svg>
      <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs w-full">
        <div>
          <div className="w-3 h-3 rounded-full bg-emerald-500 mx-auto mb-1" />
          <p className="text-gray-500 dark:text-gray-400">Thu</p>
          <p className="font-medium text-gray-900 dark:text-white">{Math.round(incomePct)}%</p>
        </div>
        <div>
          <div className="w-3 h-3 rounded-full bg-rose-500 mx-auto mb-1" />
          <p className="text-gray-500 dark:text-gray-400">Chi</p>
          <p className="font-medium text-gray-900 dark:text-white">{Math.round(expensePct)}%</p>
        </div>
        <div>
          <div className="w-3 h-3 rounded-full bg-amber-500 mx-auto mb-1" />
          <p className="text-gray-500 dark:text-gray-400">Heo</p>
          <p className="font-medium text-gray-900 dark:text-white">{Math.round(savingsPct)}%</p>
        </div>
      </div>
    </div>
  );
}
