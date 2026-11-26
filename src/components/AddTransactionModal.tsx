import { useState, FormEvent } from 'react';
import { Modal } from './Modal';
import { Transaction, TransactionType } from '../types';

const CATEGORIES = [
  'Ăn uống',
  'Di chuyển',
  'Mua sắm',
  'Hóa đơn',
  'Giải trí',
  'Y tế',
  'Giáo dục',
  'Nhà ở',
  'Du lịch',
  'Lương',
  'Thưởng',
  'Freelance',
  'Thu nhập phụ',
  'Khác',
  'Cho heo ăn',
];

const PAYMENT_METHODS = ['Tiền mặt', 'Chuyển khoản', 'Thẻ tín dụng', 'Ví điện tử'];

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (tx: Omit<Transaction, 'id'>) => void;
}

export function AddTransactionModal({ isOpen, onClose, onSubmit }: AddTransactionModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState('Ăn uống');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [paymentMethod, setPaymentMethod] = useState('Tiền mặt');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setAmount('');
    setType('expense');
    setCategory('Ăn uống');
    setDate(new Date().toISOString().slice(0, 10));
    setPaymentMethod('Tiền mặt');
    setNotes('');
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Vui lòng nhập tên giao dịch');
      return;
    }
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError('Số tiền phải lớn hơn 0');
      return;
    }
    if (!date) {
      setError('Vui lòng chọn ngày');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim() || title.trim(),
      amount: amountNum,
      type,
      category,
      date,
      paymentMethod,
      notes: notes.trim(),
    });

    resetForm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Thêm giao dịch mới">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 text-sm" role="alert">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="tx-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Loại giao dịch
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                type === 'expense'
                  ? 'bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-900/40 dark:border-rose-700 dark:text-rose-300'
                  : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              Chi tiêu
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                type === 'income'
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-900/40 dark:border-emerald-700 dark:text-emerald-300'
                  : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              Thu nhập
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="tx-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Tên giao dịch <span className="text-rose-500">*</span>
          </label>
          <input
            id="tx-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-field"
            placeholder="Ví dụ: Ăn trưa, Lương tháng..."
            required
          />
        </div>

        <div>
          <label htmlFor="tx-amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Số tiền (VND) <span className="text-rose-500">*</span>
          </label>
          <input
            id="tx-amount"
            type="number"
            min="1"
            step="1000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-field"
            placeholder="150000"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="tx-category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Danh mục
            </label>
            <select
              id="tx-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-field"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="tx-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Ngày
            </label>
            <input
              id="tx-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input-field"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="tx-payment" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Phương thức thanh toán
          </label>
          <select
            id="tx-payment"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="input-field"
          >
            {PAYMENT_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="tx-desc" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Mô tả
          </label>
          <input
            id="tx-desc"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-field"
            placeholder="Mô tả ngắn (tùy chọn)"
          />
        </div>

        <div>
          <label htmlFor="tx-notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Ghi chú
          </label>
          <textarea
            id="tx-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="input-field resize-none"
            rows={2}
            placeholder="Ghi chú thêm (tùy chọn)"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={handleClose} className="btn-secondary flex-1">
            Hủy
          </button>
          <button type="submit" className="btn-primary flex-1">
            Thêm giao dịch
          </button>
        </div>
      </form>
    </Modal>
  );
}
