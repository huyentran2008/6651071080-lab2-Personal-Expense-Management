import { Link, NavLink } from "react-router-dom";
import { Wallet, Sun, Moon } from "lucide-react";

interface HeaderProps {
  dark: boolean;
  onToggleTheme: () => void;
}

export default function Header({ dark, onToggleTheme }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-emerald-700 dark:text-emerald-400">
          <span className="rounded-xl bg-emerald-100 p-2 dark:bg-emerald-950"><Wallet size={22} /></span>
          Ví Xanh
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-emerald-600" : "text-slate-500"}>Giao dịch</NavLink>
          <button onClick={onToggleTheme} aria-label="Đổi giao diện sáng tối" className="rounded-xl border border-slate-200 p-2 dark:border-slate-700">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
}