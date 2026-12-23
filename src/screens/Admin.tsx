import {
  Package,
  IndianRupee,
  AlertTriangle,
  Truck,
  Plus,
  Boxes,
  CalendarClock,
  ChevronRight,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { fmt } from '@/data';
import { useStore } from '@/store';
import { Badge } from '@/components/ui';
import { StatusBar } from '@/components/chrome';

function AdminHeader({ title }: { title: string }) {
  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-800 px-4 pb-6">
      <StatusBar light />
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent-500 text-white">
            <ShieldCheck size={16} />
          </span>
          <div>
            <p className="text-[10px] font-semibold text-slate-400">Admin Console</p>
            <p className="text-sm font-extrabold text-white">{title}</p>
          </div>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-700 text-xs font-extrabold text-white">AD</span>
      </div>
    </div>
  );
}

export function AdminBackHeader({ title }: { title: string }) {
  const { go } = useStore();
  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-800 px-4 pb-6">
      <StatusBar light />
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button onClick={() => go('admin')} aria-label="Back to dashboard" className="grid h-8 w-8 place-items-center rounded-xl bg-slate-700 text-white">
            <ArrowLeft size={16} />
          </button>
          <p className="text-sm font-extrabold text-white">{title}</p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-700 text-xs font-extrabold text-white">AD</span>
      </div>
    </div>
  );
}

export function AdminTabBar() {
  const { screen, go } = useStore();
  const tabs: [string, typeof Package][] = [
    ['admin', Package],
    ['admin-products', Boxes],
    ['admin-slots', CalendarClock],
  ];
  const labels: Record<string, string> = { admin: 'Overview', 'admin-products': 'Products', 'admin-slots': 'Slots' };
  return (
    <div className="sticky bottom-0 z-30 mt-auto border-t border-slate-100 bg-white/95 backdrop-blur">
      <div className="flex h-[64px] items-center justify-around px-2">
        {tabs.map(([id, Icon]) => {
          const active = screen === id;
          return (
            <button key={id} onClick={() => go(id as 'admin')} className="flex w-20 flex-col items-center gap-0.5 py-2">
              <Icon size={21} className={active ? 'text-accent-600' : 'text-slate-400'} strokeWidth={active ? 2.4 : 2} />
              <span className={`text-[10px] ${active ? 'font-bold text-accent-600' : 'text-slate-400'}`}>{labels[id]}</span>
            </button>
          );
        })}
      </div>
      <div className="mx-auto mb-1.5 h-1 w-32 rounded-full bg-slate-900/20" />
    </div>
  );
}

const HEAT_SLOTS = ['9–12', '12–3', '3–6', '6–9'];
const HEAT_DAYS = ['Tue 23', 'Wed 24', 'Thu 25', 'Fri 26', 'Sat 27', 'Sun 28', 'Mon 29'];
const HEAT: number[][] = [
  [82, 64, 30, 55],
  [90, 75, 45, 60],
  [70, 40, 25, 35],
  [95, 85, 70, 80],
  [100, 98, 90, 96],
  [88, 92, 60, 74],
  [65, 58, 42, 50],
];

function heatColor(v: number) {
  if (v >= 90) return 'bg-red-500 text-white';
  if (v >= 70) return 'bg-accent-400 text-white';
  if (v >= 45) return 'bg-accent-200 text-accent-800';
  if (v >= 30) return 'bg-emerald-200 text-emerald-800';
  return 'bg-emerald-500 text-white';
}

export default function AdminScreen() {
  const { go, orders, showToast } = useStore();
  const stats = [
    { icon: Package, label: "Today's Orders", value: '128', delta: '+12% vs yest.', tone: 'bg-brand-50 text-brand-600' },
    { icon: IndianRupee, label: 'Revenue', value: fmt(84230), delta: '+8.4% vs yest.', tone: 'bg-emerald-50 text-emerald-600' },
    { icon: AlertTriangle, label: 'Low Stock', value: '7', delta: 'needs restock', tone: 'bg-accent-50 text-accent-600' },
    { icon: Truck, label: 'Pending Deliveries', value: '36', delta: 'next slot 3–6 PM', tone: 'bg-red-50 text-red-500' },
  ];
  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <AdminHeader title="Dashboard" />
      <div className="-mt-3 flex-1 rounded-t-3xl bg-slate-50 pb-4">
        <div className="grid grid-cols-2 gap-3 p-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="rounded-2xl bg-white p-3.5 shadow-card">
                <span className={`grid h-8 w-8 place-items-center rounded-lg ${s.tone}`}>
                  <Icon size={15} />
                </span>
                <p className="mt-2 text-lg font-extrabold leading-none text-slate-900">{s.value}</p>
                <p className="mt-1 text-[10px] font-bold text-slate-500">{s.label}</p>
                <p className="text-[9px] font-semibold text-slate-400">{s.delta}</p>
              </div>
            );
          })}
        </div>

        <div className="mx-4 rounded-2xl bg-white p-4 shadow-card">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-bold text-slate-900">Slot capacity · next 7 days</p>
            <div className="flex gap-1.5 text-[8px] font-bold">
              <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-white">Free</span>
              <span className="rounded bg-accent-400 px-1.5 py-0.5 text-white">Filling</span>
              <span className="rounded bg-red-500 px-1.5 py-0.5 text-white">Full</span>
            </div>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full border-separate border-spacing-1">
              <thead>
                <tr>
                  <th />
                  {HEAT_SLOTS.map((s) => (
                    <th key={s} className="pb-1 text-[9px] font-bold text-slate-400">{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HEAT_DAYS.map((d, r) => (
                  <tr key={d}>
                    <td className="pr-1 text-right text-[9px] font-bold text-slate-500">{d}</td>
                    {HEAT[r].map((v, c) => (
                      <td key={c}>
                        <button
                          onClick={() => showToast(`${d} · ${HEAT_SLOTS[c]} at ${v}% capacity`)}
                          className={`grid h-8 w-full place-items-center rounded-lg text-[9px] font-extrabold transition-transform active:scale-95 ${heatColor(v)}`}
                        >
                          {v}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mx-4 mt-4 rounded-2xl bg-white shadow-card">
          <div className="flex items-center justify-between p-4 pb-2">
            <p className="text-xs font-bold text-slate-900">Recent orders</p>
            <button onClick={() => go('admin-products')} className="text-[11px] font-bold text-brand-600">View all</button>
          </div>
          {orders.slice(0, 4).map((o) => (
            <div key={o.id} className="flex items-center gap-3 border-t border-slate-100 px-4 py-2.5">
              <img src={o.items[0].image} alt="" className="h-9 w-9 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="text-[11px] font-bold text-slate-900">{o.id}</p>
                <p className="text-[9px] text-slate-400">{o.items[0].name}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-bold text-slate-900">{fmt(o.total)}</p>
                <p className="text-[9px] text-slate-400">{o.date} · {o.slot}</p>
              </div>
              <Badge tone={o.status === 'Upcoming' ? 'indigo' : o.status === 'Delivered' ? 'green' : 'red'}>{o.status}</Badge>
            </div>
          ))}
        </div>

        <div className="mx-4 mt-4">
          <p className="mb-2 text-xs font-bold text-slate-900">Quick actions</p>
          <div className="grid grid-cols-3 gap-3">
            {(
              [
                ['Add Product', Plus, 'admin-products'],
                ['Manage Stock', Boxes, 'admin-products'],
                ['Manage Slots', CalendarClock, 'admin-slots'],
              ] as const
            ).map(([label, Icon, target]) => (
              <button
                key={label}
                onClick={() => go(target as 'admin')}
                className="flex flex-col items-center gap-2 rounded-2xl bg-white p-3 shadow-card active:scale-95"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-50 text-accent-500">
                  <Icon size={16} />
                </span>
                <span className="text-[10px] font-bold text-slate-700">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => go('home')} className="mx-4 mt-4 flex items-center justify-center gap-1.5 text-xs font-bold text-slate-400">
          Switch to customer app <ChevronRight size={13} />
        </button>
      </div>
      <AdminTabBar />
    </div>
  );
}
