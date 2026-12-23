import { useState } from 'react';
import { Ban, CalendarX, Clock, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { useStore } from '@/store';
import { PrimaryButton } from '@/components/ui';
import { AdminBackHeader, AdminTabBar } from '@/screens/Admin';

const SLOTS = ['9 AM–12 PM', '12–3 PM', '3–6 PM', '6–9 PM'];
const MONTHS = ['Dec', 'Jan'];

function Grid({ capacity, blocked, onCell, month, startOffset }: {
  capacity: Record<string, number>;
  blocked: Set<string>;
  onCell: (key: string) => void;
  month: number;
  startOffset: number;
}) {
  const daysInMonth = month === 11 ? 31 : 28;
  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  return (
    <div>
      <div className="grid grid-cols-4 gap-1.5">
        <span />
        {SLOTS.map((s) => (
          <span key={s} className="pb-1 text-center text-[8px] font-bold text-slate-400">{s.replace(' AM', '').replace(' PM', '')}</span>
        ))}
      </div>
      <div className="space-y-1.5">
        {Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) => (
          <div key={w} className="grid grid-cols-7 gap-1.5">
            {cells.slice(w * 7, w * 7 + 7).map((day, i) => {
              if (day === null) return <span key={i} />;
              const key = `${month}-${day}`;
              const isBlocked = blocked.has(key);
              const cap = capacity[key] ?? 80;
              return (
                <button key={i} onClick={() => onCell(key)} className="text-center">
                  <span className={`block text-[9px] font-bold ${isBlocked ? 'text-slate-300' : 'text-slate-600'}`}>{day}</span>
                  {isBlocked ? (
                    <span className="mt-0.5 grid h-9 place-items-center rounded-lg bg-slate-100">
                      <Ban size={12} className="text-slate-400" />
                    </span>
                  ) : (
                    <span
                      className={`mt-0.5 grid h-9 place-items-center rounded-lg text-[10px] font-extrabold ${
                        cap >= 100 ? 'bg-red-500 text-white' : cap >= 70 ? 'bg-accent-400 text-white' : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {cap}%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminSlotsScreen() {
  const { showToast } = useStore();
  const [capacity, setCapacity] = useState<Record<string, number>>({ '11-25': 100, '11-27': 95, '11-24': 60, '11-28': 100 });
  const [blocked, setBlocked] = useState<Set<string>>(new Set(['11-24', '11-25']));
  const [month, setMonth] = useState(11);
  const [cutoff, setCutoff] = useState(6);
  const [selected, setSelected] = useState<string | null>(null);

  const onCell = (key: string) => {
    setSelected(key);
  };

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <AdminBackHeader title="Delivery Slots" />
      <div className="-mt-3 flex-1 rounded-t-3xl bg-slate-50 pb-4">
        <div className="p-4 pb-2">
          <div className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-card">
            <button aria-label="Previous month" onClick={() => setMonth(11)} className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100">
              <ChevronLeft size={15} />
            </button>
            <p className="text-sm font-extrabold text-slate-900">December 2025</p>
            <button aria-label="Next month" onClick={() => setMonth(0)} className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="px-4">
          <div className="rounded-2xl bg-white p-4 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold text-slate-900">Capacity per slot</p>
              <div className="flex gap-1.5 text-[8px] font-bold">
                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-700">Open</span>
                <span className="rounded bg-accent-400 px-1.5 py-0.5 text-white">Filling</span>
                <span className="rounded bg-red-500 px-1.5 py-0.5 text-white">Full</span>
              </div>
            </div>
            <Grid capacity={capacity} blocked={blocked} onCell={onCell} month={month} startOffset={0} />
          </div>
        </div>

        {selected && (
          <div className="mx-4 mt-3 animate-fade-up rounded-2xl border border-brand-100 bg-brand-50 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-900">Edit capacity · {MONTHS[month === 11 ? 0 : 1]} {selected.split('-')[1]}</p>
              <button onClick={() => setSelected(null)} aria-label="Close editor" className="text-slate-400">
                <CalendarX size={15} />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {SLOTS.map((s) => (
                <div key={s} className="flex items-center justify-between rounded-xl bg-white px-3 py-2">
                  <span className="text-[10px] font-bold text-slate-700">{s}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setCapacity((c) => ({ ...c, [selected]: Math.max(0, (c[selected] ?? 80) - 10) }))}
                      className="grid h-6 w-6 place-items-center rounded-md bg-slate-100 text-xs font-bold"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-[11px] font-extrabold text-slate-900">{(capacity[selected] ?? 80) + '%'}</span>
                    <button
                      onClick={() => setCapacity((c) => ({ ...c, [selected]: Math.min(100, (c[selected] ?? 80) + 10) }))}
                      className="grid h-6 w-6 place-items-center rounded-md bg-brand-600 text-xs font-bold text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setBlocked((b) => (b.has(selected) ? new Set([...b].filter((x) => x !== selected)) : new Set([...b, selected])));
                showToast('Date updated');
              }}
              className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white text-xs font-bold text-slate-700"
            >
              <CalendarX size={14} /> {blocked.has(selected) ? 'Unblock this date' : 'Block this date (holiday)'}
            </button>
          </div>
        )}

        <div className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-card">
          <div className="flex items-center gap-2">
            <Clock size={15} className="text-brand-600" />
            <p className="text-xs font-bold text-slate-900">Rescheduling cut-off</p>
          </div>
          <p className="mt-1 text-[10px] text-slate-500">Customers can reschedule or cancel up to this many hours before their slot.</p>
          <div className="mt-3 flex gap-2">
            {[3, 6, 12, 24].map((h) => (
              <button
                key={h}
                onClick={() => setCutoff(h)}
                className={`flex-1 rounded-xl border py-2 text-xs font-bold ${
                  cutoff === h ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 text-slate-600'
                }`}
              >
                {h}h
              </button>
            ))}
          </div>
          <p className="mt-3 flex items-start gap-1.5 text-[10px] text-slate-400">
            <Info size={11} className="mt-0.5 shrink-0" /> Currently: customers can reschedule until {cutoff} hours before their slot.
          </p>
        </div>

        <div className="p-4">
          <PrimaryButton className="bg-brand-600" onClick={() => showToast('Slot settings saved')}>
            Save slot settings
          </PrimaryButton>
        </div>
      </div>
      <AdminTabBar />
    </div>
  );
}
