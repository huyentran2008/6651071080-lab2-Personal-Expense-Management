import { useEffect, useMemo, useState } from "react";
import { Search, Wallet, TrendingDown, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";
import { transactions } from "../data/transactions";
import TransactionCard from "../components/TransactionCard";
import { formatCurrency } from "../utils";

const PAGE_SIZE = 6;

export default function ListPage() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [type, setType] = useState("Tất cả");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(searchInput.trim().toLowerCase()), 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const categories = useMemo(() => ["Tất cả", ...Array.from(new Set(transactions.map((item) => item.category)))], []);

  const filtered = useMemo(() => transactions.filter((item) => {
    const matchesSearch = `${item.title} ${item.category} ${item.note}`.toLowerCase().includes(search);
    const matchesCategory = category === "Tất cả" || item.category === category;
    const matchesType = type === "Tất cả" || item.type === type;
    const matchesFrom = !fromDate || item.date >= fromDate;
    const matchesTo = !toDate || item.date <= toDate;
    return matchesSearch && matchesCategory && matchesType && matchesFrom && matchesTo;
  }), [search, category, type, fromDate, toDate]);

  useEffect(() => { setPage(1); }, [search, category, type, fromDate, toDate]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const income = transactions.filter((item) => item.type === "Thu").reduce((sum, item) => sum + item.amount, 0);
  const expense = transactions.filter((item) => item.type === "Chi").reduce((sum, item) => sum + item.amount, 0);
  const balance = income - expense;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">Quản lý tài chính cá nhân</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Tổng quan chi tiêu</h1>
        <p className="mt-2 text-slate-500">Theo dõi dòng tiền của bạn một cách đơn giản và rõ ràng.</p>
      </div>

      <section className="mb-8 grid gap-4 md:grid-cols-3">
        <Summary title="Số dư hiện tại" amount={balance} icon={<Wallet size={20} />} />
        <Summary title="Tổng thu nhập" amount={income} icon={<TrendingUp size={20} />} positive />
        <Summary title="Tổng chi tiêu" amount={expense} icon={<TrendingDown size={20} />} />
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">Danh sách giao dịch</h2>
            <p className="text-sm text-slate-500">{filtered.length} giao dịch phù hợp</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Dữ liệu mẫu</span>
        </div>

        <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="relative lg:col-span-2">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Tìm tên, danh mục, ghi chú..." className="field pl-10" />
          </label>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="field" aria-label="Lọc danh mục">
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={type} onChange={(event) => setType(event.target.value)} className="field" aria-label="Lọc loại giao dịch">
            {["Tất cả", "Thu", "Chi"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2 sm:col-span-2 lg:col-span-5">
            <label className="text-xs text-slate-500">Từ ngày<input type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} className="field mt-1" /></label>
            <label className="text-xs text-slate-500">Đến ngày<input type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} className="field mt-1" /></label>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {pageItems.map((item) => <TransactionCard key={item.id} transaction={item} />)}
        </div>
        {pageItems.length === 0 && <p className="rounded-xl bg-slate-50 p-8 text-center text-slate-500 dark:bg-slate-800">Không tìm thấy giao dịch phù hợp.</p>}

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="text-sm text-slate-500">Trang {page} / {pageCount}</p>
          <div className="flex gap-2">
            <button disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="page-button" aria-label="Trang trước"><ChevronLeft size={18} /></button>
            <button disabled={page >= pageCount} onClick={() => setPage((value) => value + 1)} className="page-button" aria-label="Trang sau"><ChevronRight size={18} /></button>
          </div>
        </div>
      </section>
      <p className="mt-5 text-center text-xs text-slate-400">Ví Xanh · Dữ liệu minh họa phục vụ bài thực hành</p>
    </main>
  );
}

interface SummaryProps { title: string; amount: number; icon: React.ReactNode; positive?: boolean; }
function Summary({ title, amount, icon, positive = false }: SummaryProps) {
  return (
    <div className="rounded-3xl bg-emerald-700 p-5 text-white shadow-lg shadow-emerald-900/10">
      <div className="flex items-center justify-between text-emerald-100"><span className="text-sm">{title}</span>{icon}</div>
      <p className="mt-4 text-2xl font-bold">{positive ? "+" : ""}{formatCurrency(amount)}</p>
    </div>
  );
}