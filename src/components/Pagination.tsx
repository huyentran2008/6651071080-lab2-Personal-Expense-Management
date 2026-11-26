interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  pageSize: number;
  /** Số trang giao dịch (không tính trang đặc biệt) */
  transactionPages: number;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
  transactionPages,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const isTxPage = currentPage <= transactionPages;
  const start = isTxPage ? (currentPage - 1) * pageSize + 1 : 0;
  const end = isTxPage ? Math.min(currentPage * pageSize, totalItems) : 0;

  const pages: number[] = [];
  const maxVisible = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const pageLabel = (page: number) => {
    if (page === transactionPages + 1) return '🐷';
    if (page === transactionPages + 2) return '📊';
    return String(page);
  };

  const pageTitle = (page: number) => {
    if (page === transactionPages + 1) return 'Cho heo ăn';
    if (page === transactionPages + 2) return 'Tổng quan';
    return `Trang ${page}`;
  };

  return (
    <nav
      className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6"
      aria-label="Phân trang"
    >
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {isTxPage ? (
          <>
            Hiển thị {start}–{end} trong tổng số {totalItems} giao dịch
          </>
        ) : currentPage === transactionPages + 1 ? (
          'Trang: Cho heo ăn (tiết kiệm)'
        ) : (
          'Trang: Tổng quan thu chi'
        )}
      </p>

      <div className="flex items-center gap-1 flex-wrap justify-center">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Trang trước"
          className="px-3 py-2 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          Trước
        </button>

        {startPage > 1 && (
          <>
            <button
              type="button"
              onClick={() => onPageChange(1)}
              title="Trang 1"
              className="px-3 py-2 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              1
            </button>
            {startPage > 2 && <span className="px-1 text-gray-400">…</span>}
          </>
        )}

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            title={pageTitle(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            aria-label={pageTitle(page)}
            className={`px-3 py-2 rounded-lg text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-primary-500 min-w-[2.5rem] ${
              page === currentPage
                ? 'bg-primary-600 text-white border-primary-600'
                : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {pageLabel(page)}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-1 text-gray-400">…</span>}
            <button
              type="button"
              onClick={() => onPageChange(totalPages)}
              title={pageTitle(totalPages)}
              className="px-3 py-2 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 min-w-[2.5rem]"
            >
              {pageLabel(totalPages)}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Trang sau"
          className="px-3 py-2 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          Sau
        </button>
      </div>
    </nav>
  );
}
