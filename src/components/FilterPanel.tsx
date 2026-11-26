import { FilterState, TransactionType } from '../types';

interface FilterPanelProps {
  filters: FilterState;
  categories: string[];
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}

export function FilterPanel({ filters, categories, onChange, onReset }: FilterPanelProps) {
  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900 dark:text-white">Bộ lọc nâng cao</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 focus:outline-none focus:underline"
        >
          Đặt lại
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="filter-category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Danh mục
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => update('category', e.target.value)}
            className="input-field"
          >
            <option value="">Tất cả</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Loại giao dịch
          </label>
          <select
            id="filter-type"
            value={filters.type}
            onChange={(e) => update('type', e.target.value as '' | TransactionType)}
            className="input-field"
          >
            <option value="">Tất cả</option>
            <option value="income">Thu nhập</option>
            <option value="expense">Chi tiêu</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-min" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Số tiền từ
          </label>
          <input
            id="filter-min"
            type="number"
            min="0"
            value={filters.minAmount}
            onChange={(e) => update('minAmount', e.target.value)}
            placeholder="0"
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="filter-max" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Số tiền đến
          </label>
          <input
            id="filter-max"
            type="number"
            min="0"
            value={filters.maxAmount}
            onChange={(e) => update('maxAmount', e.target.value)}
            placeholder="Không giới hạn"
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="filter-start" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Từ ngày
          </label>
          <input
            id="filter-start"
            type="date"
            value={filters.startDate}
            onChange={(e) => update('startDate', e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="filter-end" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Đến ngày
          </label>
          <input
            id="filter-end"
            type="date"
            value={filters.endDate}
            onChange={(e) => update('endDate', e.target.value)}
            className="input-field"
          />
        </div>
      </div>
    </div>
  );
}
