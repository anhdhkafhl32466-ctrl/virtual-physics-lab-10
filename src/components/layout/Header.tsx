import React, { useState } from 'react';
import {
  Atom,
  Home,
  BookOpen,
  FlaskConical,
  Calculator,
  ClipboardCheck,
  BarChart3,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import { NavTab } from '../../types/physics';
import { useLab } from '../../hooks/useProgress';

interface HeaderProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  totalSimulationsCount: number;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Trang chủ', icon: Home },
  { id: 'curriculum', label: 'Chương trình học', icon: BookOpen },
  { id: 'lab', label: 'Phòng thí nghiệm', icon: FlaskConical },
  { id: 'formulas', label: 'Công thức & What If?', icon: Calculator },
  { id: 'quiz', label: 'Bài kiểm tra', icon: ClipboardCheck },
  { id: 'progress', label: 'Tiến độ học tập', icon: BarChart3 },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  totalSimulationsCount,
}) => {
  const { isDark, toggleTheme, progress } = useLab();
  const [mobileOpen, setMobileOpen] = useState(false);

  const simPct = Math.round(
    (progress.exploredSimulations.length / Math.max(1, totalSimulationsCount)) * 100
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-cyan-500/20 bg-white/85 dark:bg-[#0B1220]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2.5 text-left group focus:outline-none shrink-0"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 p-[1px] shadow-cyan-glow shrink-0">
            <div className="w-full h-full rounded-[11px] bg-slate-950 flex items-center justify-center">
              <Atom className="w-5 h-5 text-cyan-400 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
          <div className="whitespace-nowrap">
            <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>VIRTUAL PHYSICS</span>
              <span className="text-blue-600 dark:text-cyan-400">LAB</span>
            </div>
            <div className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 tracking-wide">
              PHÒNG THÍ NGHIỆM VẬT LÝ 10
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-0.5 bg-slate-100/90 dark:bg-slate-900/80 p-1 rounded-xl border border-slate-200/80 dark:border-slate-800">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-blue-600 text-white dark:bg-gradient-to-r dark:from-blue-600 dark:to-cyan-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigate('progress')}
            title="Tiến độ thực hành thí nghiệm"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-cyan-500/25 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-400 transition-colors whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>
              Lab:{' '}
              <strong className="text-blue-600 dark:text-cyan-400 font-mono">
                {progress.exploredSimulations.length}/{totalSimulationsCount}
              </strong>{' '}
              ({simPct}%)
            </span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Chuyển giao diện Sáng / Tối"
            title={isDark ? 'Chuyển sang Chế độ Sáng (Máy chiếu)' : 'Chuyển sang Chế độ Phòng thí nghiệm Tối'}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-cyan-300 hover:border-cyan-400 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Mở menu"
            className="xl:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Nav Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E172A] px-4 py-3 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-blue-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.id === 'progress' && (
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-900/20 dark:bg-slate-950/30">
                    {progress.exploredSimulations.length}/{totalSimulationsCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
