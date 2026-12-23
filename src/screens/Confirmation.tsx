import { CalendarPlus, Package, Truck, Copy, Check } from 'lucide-react';
import { useStore, fmtDate } from '@/store';
import { PrimaryButton } from '@/components/ui';
import { StatusBar } from '@/components/chrome';

export default function ConfirmationScreen() {
  const { lastOrder, slot, go, showToast } = useStore();
  if (!lastOrder) return null;
  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center px-6 pt-10">
        <div className="animate-scale-in grid h-24 w-24 place-items-center rounded-full bg-emerald-500 shadow-float">
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
            <path
              d="M14 27.5 L22 35.5 L38 18"
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="80"
              className="animate-draw-check"
            />
          </svg>
        </div>
        <h1 className="mt-6 animate-fade-up text-2xl font-extrabold text-slate-900">Order confirmed!</h1>
        <p className="mt-1.5 animate-fade-up text-center text-sm text-slate-500">
          We have received your order and locked your delivery slot.
        </p>

        <div className="mt-6 w-full animate-fade-up rounded-2xl bg-brand-600 p-5 text-white shadow-float">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-200">Order ID</span>
            <button
              onClick={() => showToast('Order ID copied')}
              className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold"
            >
              <Copy size={11} /> Copy
            </button>
          </div>
          <p className="mt-0.5 text-lg font-extrabold tracking-wide">{lastOrder.id}</p>
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/10 p-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-500">
              <Truck size={20} />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-200">Arriving on</p>
              <p className="text-base font-extrabold">
                {slot ? fmtDate(slot.date) : lastOrder.date} · {slot?.slotLabel ?? lastOrder.slot}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 w-full space-y-2.5">
          <button
            onClick={() => showToast('Added to calendar')}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-brand-600 text-sm font-bold text-brand-600 active:scale-[0.98]"
          >
            <CalendarPlus size={16} /> Add to calendar
          </button>
          <button
            onClick={() => go('tracking')}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-700 active:scale-[0.98]"
          >
            <Package size={16} /> Track order
          </button>
        </div>
      </div>
      <div className="p-4 pb-8">
        <PrimaryButton onClick={() => go('home')} className="bg-brand-600">
          <Check size={16} /> Continue shopping
        </PrimaryButton>
      </div>
    </div>
  );
}
