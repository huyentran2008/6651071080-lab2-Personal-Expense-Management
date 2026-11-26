import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Tag, Wallet } from "lucide-react";
import { transactions } from "../data/transactions";
import { formatCurrency } from "../utils";

export default function DetailPage() {
  const { id } = useParams();
  const transaction = transactions.find((item) => item.id === Number(id));

  if (!transaction) {
    return <main className="mx-auto max-w-3xl px-4 py-16 text-center"><h1 className="text-2xl font-bold">Không tìm thấy giao dịch</h1><Link className="mt-4 inline-block text-emerald-600" to="/">Quay lại danh sách</Link></main>;
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400"><ArrowLeft size={18} /> Quay lại giao dịch</Link>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">
        <div className="flex items-center gap-3">
          <span className="rounded-2xl bg-emerald-100 p-3 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><Wallet size={24} /></span>
          <div><p className="text-sm text-slate-500">Chi tiết giao dịch #{transaction.id}</p><h1 className="text-2xl font-bold">{transaction.title}</h1></div>
        </div>
        <p className={`my-8 text-3xl font-bold ${transaction.type === "Thu" ? "text-emerald-600" : "text-rose-600"}`}>{transaction.type === "Thu" ? "+" : "-"}{formatCurrency(transaction.amount)}</p>
        <div className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
          <DetailRow icon={<Tag size={18} />} label="Danh mục" value={transaction.category} />
          <DetailRow icon={<CalendarDays size={18} />} label="Ngày giao dịch" value={new Date(transaction.date).toLocaleDateString("vi-VN")} />
          <DetailRow icon={<Wallet size={18} />} label="Loại giao dịch" value={transaction.type} />
        </div>
        <div className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="mb-1 text-sm font-semibold">Ghi chú</p><p className="text-slate-600 dark:text-slate-300">{transaction.note || "Không có ghi chú."}</p></div>
      </section>
    </main>
  );
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div className="flex items-center justify-between gap-4"><span className="flex items-center gap-2 text-slate-500">{icon}{label}</span><strong>{value}</strong></div>;
}