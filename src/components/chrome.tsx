import { useState, type ReactNode } from 'react';
import {
  ChevronLeft,
  Home,
  LayoutGrid,
  ShoppingBag,
  Package,
  User,
  Bell,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { useStore, type ScreenId } from '@/store';

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-6">
      <div className="phone-screen relative overflow-hidden rounded-[44px] border-[10px] border-slate-900 bg-slate-50 shadow-2xl">
        <div className="absolute left-1/2 top-2 z-50 h-6 w-28 -translate-x-1/2 rounded-full bg-slate-900" />
        <div className="relative flex h-full w-full flex-col overflow-y-auto no-scrollbar">{children}</div>
      </div>
    </div>
  );
}

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`flex h-12 shrink-0 items-end justify-between px-6 pb-1 text-xs font-semibold ${light ? 'text-white' : 'text-slate-900'}`}
    >
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="tracking-tighter">▮▮▮</span>
        <span>􀙇</span>
        <span className="rounded-sm border border-current px-1">85</span>
      </span>
    </div>
  );
}

export function TopBar({
  title,
  showBack = true,
  right,
  transparent,
}: {
  title: string;
  showBack?: boolean;
  right?: ReactNode;
  transparent?: boolean;
}) {
  const { go } = useStore();
  return (
    <div
      className={`sticky top-0 z-30 flex h-14 items-center gap-3 px-4 ${transparent ? '' : 'border-b border-slate-100 bg-white/95 backdrop-blur'}`}
    >
      {showBack && (
        <button
          onClick={() => go('home')}
          aria-label="Back"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white shadow-card"
        >
          <ChevronLeft size={20} className="text-slate-700" />
        </button>
      )}
      <h1 className="flex-1 truncate text-base font-bold text-slate-900">{title}</h1>
      {right}
    </div>
  );
}

export function BottomNav() {
  const { screen, go, cartCount } = useStore();
  const items: { id: ScreenId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'listing', label: 'Categories', icon: LayoutGrid },
    { id: 'cart', label: 'Cart', icon: ShoppingBag },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'profile', label: 'Profile', icon: User },
  ];
  return (
    <div className="sticky bottom-0 z-30 mt-auto border-t border-slate-100 bg-white/95 backdrop-blur">
      <div className="flex h-[68px] items-center justify-around px-2 pb-1">
        {items.map((it) => {
          const active = screen === it.id || (it.id === 'orders' && screen === 'tracking');
          const Icon = it.icon;
          return (
            <button
              key={it.id}
              onClick={() => go(it.id)}
              className="relative flex w-16 flex-col items-center gap-0.5 py-2"
            >
              <span className="relative">
                <Icon
                  size={22}
                  className={active ? 'text-brand-600' : 'text-slate-400'}
                  strokeWidth={active ? 2.4 : 2}
                />
                {it.id === 'cart' && cartCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent-500 px-1 text-[9px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </span>
              <span className={`text-[10px] ${active ? 'font-bold text-brand-600' : 'text-slate-400'}`}>{it.label}</span>
            </button>
          );
        })}
      </div>
      <div className="mx-auto mb-1.5 h-1 w-32 rounded-full bg-slate-900/20" />
    </div>
  );
}

export function ThemeToggle() {
  const { dark, setDark } = useStore();
  return (
    <button
      onClick={() => setDark(!dark)}
      aria-label="Toggle theme"
      className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-card"
    >
      {dark ? <Sun size={16} className="text-accent-500" /> : <Moon size={16} className="text-slate-600" />}
    </button>
  );
}

export function NotifBell() {
  return (
    <button aria-label="Notifications" className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-card">
      <Bell size={16} className="text-slate-600" />
    </button>
  );
}

export function BottomSheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const [closing, setClosing] = useState(false);
  const close = () => {
    setClosing(true);
    setTimeout(onClose, 180);
  };
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div
        className={`absolute inset-0 bg-slate-900/50 ${closing ? 'animate-fade-out opacity-0 transition-opacity duration-200' : 'animate-fade-in'}`}
        onClick={close}
      />
      <div
        className={`relative max-h-[80%] overflow-y-auto no-scrollbar rounded-t-3xl bg-white px-5 pb-8 pt-3 ${closing ? 'translate-y-full transition-transform duration-200' : 'animate-slide-up'}`}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200" />
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
          <button onClick={close} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full bg-slate-100">
            <X size={16} className="text-slate-500" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
