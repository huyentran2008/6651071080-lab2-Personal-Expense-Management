import { useParams, Link } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { formatCurrency } from '../utils';

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const { transactions } = useTransactions();
  const transaction = transactions.find((t) => t.id === id);

  if (!transaction) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Không tìm thấy giao dịch
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Giao dịch với ID &quot;{id}&quot; không tồn tại.
        </p>
        <Link to="/" className="btn-primary inline-block mt-6">
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  const isIncome = transaction.type === 'income';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 mb-6 focus:outline-none focus:underline"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Quay lại danh sách
      </Link>

      <article className="card">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium ${
                  isIncome
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'
                }`}
              >
                {isIncome ? 'Thu nhập' : 'Chi tiêu'}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {transaction.category}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {transaction.title}
            </h1>
          </div>
          <p
            className={`text-3xl font-bold ${
              isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {isIncome ? '+' : '-'}
            {formatCurrency(transaction.amount)}
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gray-200 dark:border-gray-700 pt-6">
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Mô tả</dt>
            <dd className="mt-1 text-gray-900 dark:text-white">{transaction.description}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Ngày giao dịch</dt>
            <dd className="mt-1 text-gray-900 dark:text-white">
              {new Date(transaction.date).toLocaleDateString('vi-VN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Phương thức thanh toán</dt>
            <dd className="mt-1 text-gray-900 dark:text-white">{transaction.paymentMethod}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">ID giao dịch</dt>
            <dd className="mt-1 text-gray-900 dark:text-white font-mono">{transaction.id}</dd>
          </div>
          {transaction.notes && (
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Ghi chú</dt>
              <dd className="mt-1 text-gray-900 dark:text-white">{transaction.notes}</dd>
            </div>
          )}
        </dl>
      </article>
    </div>
  );
}
