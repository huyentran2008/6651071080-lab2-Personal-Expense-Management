import { Link } from 'react-router-dom';
import { Transaction } from '../types';
import { formatCurrency, truncateText } from '../utils';

interface CardProps {
  transaction: Transaction;
}

export function Card({ transaction }: CardProps) {
  const isIncome = transaction.type === 'income';

  return (
    <Link
      to={`/item/${transaction.id}`}
      className="card block hover:shadow-md hover:border-primary-300 dark:hover:border-primary-600 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                isIncome
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                  : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'
              }`}
            >
              {isIncome ? 'Thu nhập' : 'Chi tiêu'}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {transaction.category}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white truncate">
            {transaction.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {truncateText(transaction.description, 60)}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p
            className={`font-bold text-lg ${
              isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {isIncome ? '+' : '-'}
            {formatCurrency(transaction.amount)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {new Date(transaction.date).toLocaleDateString('vi-VN')}
          </p>
        </div>
      </div>
    </Link>
  );
}
