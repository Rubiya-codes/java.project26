import {
  MapPin,
  CreditCard,
  Heart,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
  Moon,
  Sun,
  Trash2,
} from 'lucide-react';
import { useStore } from '@/store';
import { StatusBar, TopBar, BottomNav } from '@/components/chrome';

export default function ProfileScreen() {
  const { dark, setDark, wishlist, showToast } = useStore();
  const rows: [typeof MapPin, string, string | number, string][] = [
    [MapPin, 'Saved addresses', 'Home · Indiranagar', 'profile-address'],
    [CreditCard, 'Payment methods', 'UPI · •• Card', 'profile-pay'],
    [Heart, 'Wishlist', wishlist.length + ' items', 'profile-wish'],
    [Bell, 'Notifications', 'Offers & updates', 'profile-notif'],
    [HelpCircle, 'Help & support', '24x7 chat', 'profile-help'],
  ];
  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <StatusBar />
      <TopBar title="Profile" showBack={false} />
      <div className="flex-1 p-4">
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-card">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xl font-extrabold text-white">AS</span>
          <div className="flex-1">
            <p className="text-base font-extrabold text-slate-900">Aarav Sharma</p>
            <p className="text-xs text-slate-500">aarav.sharma@example.com</p>
            <span className="mt-1 inline-block rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-bold text-accent-600">Delivio Gold · 1,240 pts</span>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            ['Orders', '18'],
            ['Saved slots', '3'],
            ['Wishlist', String(wishlist.length)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white p-3 text-center shadow-card">
              <p className="text-lg font-extrabold text-brand-600">{v}</p>
              <p className="text-[10px] font-semibold text-slate-500">{k}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-card">
          {rows.map(([Icon, label, value, key], i) => (
            <button
              key={key}
              onClick={() => showToast(label + ' — demo only')}
              className={`flex w-full items-center gap-3 px-4 py-4 ${i > 0 ? 'border-t border-slate-100' : ''}`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon size={16} />
              </span>
              <span className="flex-1 text-left text-sm font-semibold text-slate-800">{label}</span>
              <span className="text-[11px] text-slate-400">{value}</span>
              <ChevronRight size={16} className="text-slate-300" />
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow-card">
          <span className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600">
              {dark ? <Moon size={16} /> : <Sun size={16} />}
            </span>
            <span className="text-sm font-semibold text-slate-800">Dark mode</span>
          </span>
          <button
            role="switch"
            aria-checked={dark}
            onClick={() => setDark(!dark)}
            className={`relative h-6 w-11 rounded-full transition-colors ${dark ? 'bg-brand-600' : 'bg-slate-200'}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${dark ? 'left-[22px]' : 'left-0.5'}`} />
          </button>
        </div>

        <button
          onClick={() => showToast('Signed out (demo)')}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-red-100 bg-white text-sm font-bold text-red-500"
        >
          <LogOut size={16} /> Log out
        </button>
        <p className="mt-4 flex items-center justify-center gap-1 text-center text-[10px] text-slate-400">
          <Trash2 size={10} /> Delivio v2.4.1 · scheduled delivery powered by local hubs
        </p>
      </div>
      <BottomNav />
    </div>
  );
}
