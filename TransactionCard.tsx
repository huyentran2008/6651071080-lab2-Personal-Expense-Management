import { Link } from "react-router-dom";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { Transaction } from "../types";
import { formatCurrency } from "../utils";

interface Props { transaction: Transaction; }

export default function TransactionCard({ transaction }: Props) {
  const income = transaction.type === "Thu";
  return (
    <Link to={`/transaction/${transaction.id}`} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex min-w-0 items-center gap-3">
        <span className={`rounded-xl p-3 ${income ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"}`}>
          {income ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold">{transaction.title}</p>
          <p className="text-sm text-slate-500">{transaction.category} · {new Date(transaction.date).toLocaleDateString("vi-VN")}</p>
        </div>
      </div>
      <p className={`whitespace-nowrap font-bold ${income ? "text-emerald-600" : "text-rose-600"}`}>
        {income ? "+" : "-"}{formatCurrency(transaction.amount)}
      </p>
    </Link>
  );
}