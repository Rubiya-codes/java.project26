import { useState } from 'react';
import {
  Package,
  Phone,
  MessageCircle,
  ChevronRight,
  Bike,
  XCircle,
  CalendarClock,
  Info,
  Check,
  Truck,
  PackageCheck,
} from 'lucide-react';
import { fmt } from '@/data';
import { useStore } from '@/store';
import { Badge, EmptyState, PrimaryButton } from '@/components/ui';
import { StatusBar, TopBar, BottomNav, BottomSheet } from '@/components/chrome';
import { CalendarStrip, SlotGrid } from '@/screens/SlotPicker';
import type { Order } from '@/data';

function OrderCard({ order, onTrack }: { order: Order; onTrack: () => void }) {
  const tone = order.status === 'Upcoming' ? 'indigo' : order.status === 'Delivered' ? 'green' : 'red';
  return (
    <div className="rounded-2xl bg-white p-4 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex -space-x-6">
          {order.items.slice(0, 2).map((it, i) => (
            <img key={i} src={it.image} alt="" className="h-12 w-12 rounded-xl border-2 border-white object-cover" />
          ))}
        </div>
        <div className="flex-1">
          <p className="text-xs font-bold text-slate-900">{order.items[0].name}{order.items.length > 1 && ` +${order.items.length - 1} more`}</p>
          <p className="text-[10px] text-slate-400">{order.id} · {fmt(order.total)}</p>
        </div>
        <Badge tone={tone as 'indigo'}>{order.status}</Badge>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
        <span className="flex items-center gap-2 text-[11px] font-bold text-slate-700">
          <CalendarClock size={13} className="text-brand-600" /> {order.date} · {order.slot}
        </span>
        <button onClick={onTrack} className="flex items-center gap-0.5 text-[11px] font-bold text-brand-600">
          {order.status === 'Delivered' ? 'View' : 'Track'} <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}

const TIMELINE = [
  { label: 'Order placed', sub: 'We received your order', icon: Check },
  { label: 'Packed', sub: 'Ready at the fulfillment hub', icon: Package },
  { label: 'Out for delivery', sub: 'Partner is on the way', icon: Truck },
  { label: 'Delivered', sub: 'Enjoy your order', icon: PackageCheck },
];

export function TrackingScreen() {
  const { orders, cancelOrder, showToast } = useStore();
  const upcoming = orders.filter((o) => o.status === 'Upcoming');
  const order = upcoming[0] ?? orders[0];
  const [sheet, setSheet] = useState(false);
  const [newDate, setNewDate] = useState<Date | null>(null);
  const [newSlot, setNewSlot] = useState<string | null>(null);
  const cutoffPassed = true;

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <StatusBar />
      <TopBar title="Track order" />
      <div className="flex-1 space-y-4 p-4 pb-6">
        <div className="rounded-2xl bg-white p-4 shadow-card">
          <div className="flex items-center justify-between">
            <p className="text-sm font-extrabold text-slate-900">{order.id}</p>
            <Badge tone="orange">Arriving {order.date} · {order.slot}</Badge>
          </div>

          <div className="relative mt-5 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-100 via-brand-50 to-accent-50">
            <div className="h-40 opacity-40" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #c7d2fe 0 12px, #eef2ff 12px 24px)' }} />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-float animate-fade-up">
                <Bike size={24} />
              </span>
            </div>
            <div className="absolute inset-x-4 bottom-3 flex items-center justify-between rounded-xl bg-white/90 px-3 py-2 backdrop-blur">
              <span className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-500 text-xs font-extrabold text-white">RS</span>
                <span>
                  <span className="block text-[11px] font-bold text-slate-900">Ravi Suresh</span>
                  <span className="block text-[9px] text-slate-500">Delivery partner</span>
                </span>
              </span>
              <span className="flex gap-1.5">
                <button aria-label="Call partner" className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white"><Phone size={13} /></button>
                <button aria-label="Chat with partner" className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-600"><MessageCircle size={13} /></button>
              </span>
              <span className="rounded-lg bg-brand-600 px-2.5 py-1.5 text-[10px] font-extrabold text-white">ETA 18 min</span>
            </div>
          </div>

          <div className="mt-5">
            {TIMELINE.map((t, i) => {
              const done = i < order.step;
              const active = i === order.step;
              const Icon = t.icon;
              return (
                <div key={t.label} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full ${
                        done ? 'bg-emerald-500 text-white' : active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      <Icon size={13} strokeWidth={2.6} />
                    </span>
                    {i < TIMELINE.length - 1 && <span className={`h-7 w-0.5 ${done ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
                  </div>
                  <div className="pb-4">
                    <p className={`text-xs font-bold ${done || active ? 'text-slate-900' : 'text-slate-400'}`}>{t.label}</p>
                    <p className="text-[10px] text-slate-400">{t.sub}</p>
                    {active && <Badge tone="indigo" className="mt-1">Current status</Badge>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              if (cutoffPassed) showToast('Reschedule cut-off passed — slot is locked');
              else setSheet(true);
            }}
            className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-brand-600 text-xs font-bold text-brand-600"
          >
            <CalendarClock size={15} /> Reschedule
          </button>
          <button
            onClick={() => {
              if (cutoffPassed) showToast('Cancel cut-off passed — slot is locked');
              else cancelOrder(order.id);
            }}
            className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-slate-200 text-xs font-bold text-slate-600"
          >
            <XCircle size={15} /> Cancel order
          </button>
        </div>
        {cutoffPassed && (
          <p className="flex items-center justify-center gap-1.5 text-center text-[10px] text-slate-400">
            <Info size={11} /> Reschedule & cancel lock 6 hours before your slot
          </p>
        )}
      </div>

      {sheet && (
        <BottomSheet title="Reschedule delivery" onClose={() => setSheet(false)}>
          <div className="rounded-xl bg-slate-50 p-3 text-center text-xs font-bold text-slate-600">
            Current slot: {order.date} · {order.slot}
          </div>
          <p className="mb-2 mt-4 text-xs font-bold text-slate-800">Pick a new date</p>
          <CalendarStrip selected={newDate} onSelect={setNewDate} />
          <p className="mb-2 mt-4 text-xs font-bold text-slate-800">Pick a new time slot</p>
          <SlotGrid
            selectedId={newSlot}
            onSelect={(id) => setNewSlot(id)}
            capacity={{} as Record<string, 'ok'>}
          />
          <p className="mt-3 flex items-start gap-2 rounded-xl bg-accent-50 p-3 text-[11px] font-semibold text-accent-700">
            <Info size={13} className="mt-0.5 shrink-0" /> You can reschedule free of charge until 6 hours before your slot.
          </p>
          <PrimaryButton
            className="mt-4 bg-brand-600"
            disabled={!newDate || !newSlot}
            onClick={() => {
              setSheet(false);
              showToast('Delivery rescheduled');
            }}
          >
            Confirm new slot
          </PrimaryButton>
        </BottomSheet>
      )}
      <div className="sticky bottom-0 bg-slate-50">
        <div className="mx-auto h-1 w-32 rounded-full bg-slate-900/20" />
      </div>
    </div>
  );
}

export default function OrdersScreen() {
  const { orders, go } = useStore();
  const [tab, setTab] = useState<'Upcoming' | 'Delivered' | 'Cancelled'>('Upcoming');
  const list = orders.filter((o) => o.status === tab);

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <StatusBar />
      <TopBar title="My Orders" showBack={false} />
      <div className="mx-4 flex gap-1 rounded-xl bg-slate-100 p-1">
        {(['Upcoming', 'Delivered', 'Cancelled'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`h-9 flex-1 rounded-lg text-xs font-bold transition-all ${tab === t ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="flex-1 space-y-3 p-4">
        {list.length === 0 ? (
          <EmptyState
            icon={<Package size={34} />}
            title={`No ${tab.toLowerCase()} orders`}
            body={tab === 'Upcoming' ? 'Place an order and pick a delivery slot that suits you.' : 'Nothing here yet.'}
            cta={tab === 'Upcoming' ? 'Start shopping' : undefined}
            onCta={() => go('home')}
          />
        ) : (
          list.map((o) => <OrderCard key={o.id} order={o} onTrack={() => go('tracking')} />)
        )}
      </div>
      <BottomNav />
    </div>
  );
}
