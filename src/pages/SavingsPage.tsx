import { useState, useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { formatCurrency } from '../utils';
import { AddTransactionModal } from '../components/AddTransactionModal';
import { Transaction } from '../types';

export function SavingsPage() {
  const { transactions, addTransaction } = useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const savingsTx = useMemo(
    () =>
      transactions
        .filter((t) => t.category === 'Cho heo ăn')
        .sort((a, b) => b.date.localeCompare(a.date)),
    [transactions]
  );

  const totalSavings = savingsTx.reduce((s, t) => s + t.amount, 0);

  // Goal example
  const goal = 10000000;
  const progress = Math.min((totalSavings / goal) * 100, 100);

  const handleAdd = (tx: Omit<Transaction, 'id'>) => {
    addTransaction({
      ...tx,
      category: 'Cho heo ăn',
      type: 'expense', // tiền bỏ vào heo coi như chi tiêu tiết kiệm
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span aria-hidden="true">🐷</span> Cho heo ăn
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Theo dõi tiền tiết kiệm của bạn
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="btn-primary inline-flex items-center gap-2 shrink-0"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Bỏ tiền vào heo
        </button>
      </div>

      {/* Piggy summary */}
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
                  Mục tiêu: {formatCurrency(goal)}
                </span>
                <span className="font-medium text-amber-800 dark:text-amber-200">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="h-3 bg-amber-200 dark:bg-amber-900/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="card">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4">
          Lịch sử bỏ heo ({savingsTx.length})
        </h2>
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
              onClick={() => setIsModalOpen(true)}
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

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAdd}
      />
    </div>
  );
}
