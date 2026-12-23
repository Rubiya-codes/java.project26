import { useMemo, useState } from 'react';
import { Check, Truck, Info, Pencil, Clock } from 'lucide-react';
import { SLOTS, fmt } from '@/data';
import { useStore, fmtDate, type ScheduledSlot } from '@/store';
import { PrimaryButton } from '@/components/ui';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export interface DayState {
  disabled?: boolean;
  weekend?: boolean;
}

export function CalendarStrip({
  selected,
  onSelect,
}: {
  selected: Date | null;
  onSelect: (d: Date) => void;
}) {
  const days = useMemo(() => {
    const start = new Date(2025, 11, 23);
    return Array.from({ length: 14 }, (_, i) => {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      return { date: d, disabled: i === 5 || i === 6, weekend: d.getDay() === 0 || d.getDay() === 6 };
    });
  }, []);

  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-1">
      {days.map(({ date, disabled, weekend }) => {
        const sel = selected?.toDateString() === date.toDateString();
        return (
          <button
            key={date.toISOString()}
            disabled={disabled}
            onClick={() => onSelect(date)}
            className={`flex h-[68px] w-[52px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl border text-center transition-all ${
              sel
                ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                : disabled
                  ? 'border-slate-100 bg-slate-50 text-slate-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300'
            }`}
          >
            <span className="text-[10px] font-semibold opacity-70">{DAYS[date.getDay()]}</span>
            <span className="text-lg font-bold leading-none">{date.getDate()}</span>
            <span className="text-[9px] opacity-70">{MONTHS[date.getMonth()]}</span>
            {weekend && !disabled && !sel && (
              <span className="absolute mt-11 rounded bg-accent-50 px-1 text-[8px] font-bold text-accent-600">WKND</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function SlotGrid({
  selectedId,
  onSelect,
  capacity,
}: {
  selectedId: string | null;
  onSelect: (id: string, label: string, fee: number) => void;
  capacity?: Record<string, 'ok' | 'almost' | 'full'>;
}) {
  const defaultCap: Record<string, 'ok' | 'almost' | 'full'> = {
    s1: 'ok',
    s2: 'almost',
    s3: 'full',
    s4: 'ok',
  };
  const cap = capacity ?? defaultCap;
  return (
    <div className="grid grid-cols-2 gap-2.5 px-4">
      {SLOTS.map((s) => {
        const state = cap[s.id] ?? 'ok';
        const sel = selectedId === s.id;
        const full = state === 'full';
        return (
          <button
            key={s.id}
            disabled={full}
            onClick={() => onSelect(s.id, s.label, s.fee)}
            className={`relative rounded-2xl border p-3 text-left transition-all ${
              full
                ? 'border-slate-100 bg-slate-50'
                : sel
                  ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white hover:border-brand-300'
            }`}
          >
            {state === 'almost' && !sel && (
              <span className="absolute -top-2 right-2 rounded-full bg-accent-500 px-2 py-0.5 text-[9px] font-bold text-white">
                2 left
              </span>
            )}
            <Clock size={14} className={sel ? 'text-brand-200' : 'text-slate-400'} />
            <p className={`mt-1 text-xs font-bold ${full ? 'text-slate-400 line-through' : ''}`}>{s.label}</p>
            <p className={`text-[10px] font-semibold ${sel ? 'text-brand-200' : full ? 'text-slate-300' : 'text-slate-400'}`}>
              {full ? 'Slot full' : s.fee === 0 ? 'Free' : `Express +${fmt(s.fee)}`}
            </p>
            {sel && (
              <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-white">
                <Check size={10} className="text-brand-600" strokeWidth={3} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function SlotPickerBody({
  slot,
  setSlot,
  showSplit = true,
}: {
  slot: ScheduledSlot | null;
  setSlot: (s: ScheduledSlot | null) => void;
  showSplit?: boolean;
}) {
  const { showToast } = useStore();
  const [date, setDate] = useState<Date | null>(slot?.date ?? null);
  const [slotId, setSlotId] = useState<string | null>(slot?.slotId ?? null);
  const [split, setSplit] = useState(false);
  const [instructions, setInstructions] = useState('');
  const [error, setError] = useState<string | null>(null);
  const pickDate = (d: Date) => {
    setDate(d);
    setError(null);
  };

  return (
    <div className="pb-4">
      <CalendarStrip selected={date} onSelect={pickDate} />
      <div className="mt-4 flex items-center justify-between px-4">
        <h3 className="text-sm font-bold text-slate-900">Choose a time slot</h3>
        <span className="text-[10px] font-semibold text-slate-400">Local time</span>
      </div>
      <div className="mt-3">
        <SlotGrid
          selectedId={slotId}
          onSelect={(id, label, fee) => {
            setSlotId(id);
            setError(null);
            if (date) setSlot({ date, slotId: id, slotLabel: label, fee });
          }}
        />
      </div>

      {date && slotId && (
        <div className="mx-4 mt-4 animate-fade-up rounded-2xl border border-brand-100 bg-brand-50 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-brand-600" />
              <p className="text-xs font-bold text-slate-900">Your order arrives</p>
            </div>
            <button className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm" aria-label="Edit slot">
              <Pencil size={12} className="text-brand-600" />
            </button>
          </div>
          <p className="mt-1.5 text-base font-extrabold text-brand-700">
            {fmtDate(date)}, {SLOTS.find((s) => s.id === slotId)?.label}
          </p>
        </div>
      )}

      {showSplit && (
        <div className="mx-4 mt-3 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
          <div>
            <p className="text-xs font-bold text-slate-900">Split delivery</p>
            <p className="text-[10px] text-slate-500">Different slots for different items</p>
          </div>
          <button
            role="switch"
            aria-checked={split}
            onClick={() => {
              setSplit(!split);
              showToast(split ? 'Split delivery off' : 'Split delivery on — assign slots per item');
            }}
            className={`relative h-6 w-11 rounded-full transition-colors ${split ? 'bg-brand-600' : 'bg-slate-200'}`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${split ? 'left-[22px]' : 'left-0.5'}`}
            />
          </button>
        </div>
      )}

      <div className="mx-4 mt-3">
        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          rows={2}
          placeholder="Delivery instructions — e.g. leave at reception, call on arrival…"
          className="w-full rounded-2xl border border-slate-200 bg-white p-3.5 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="mx-4 mt-3 flex items-start gap-2 rounded-2xl bg-slate-50 p-3.5">
        <Info size={14} className="mt-0.5 shrink-0 text-brand-500" />
        <p className="text-[11px] font-medium leading-relaxed text-slate-600">
          Free rescheduling until <b>6 hours</b> before your slot starts.
        </p>
      </div>

      {error && <p className="mx-4 mt-2 text-center text-xs font-semibold text-red-500">{error}</p>}

      <div className="sticky bottom-0 mt-auto bg-white/95 p-4 pb-6 backdrop-blur border-t border-slate-100">
        <PrimaryButton
          disabled={!date || !slotId}
          onClick={() => {
            if (!date || !slotId) {
              setError('Please pick a date and a time slot to continue.');
              return;
            }
            setSlot({ date, slotId, slotLabel: SLOTS.find((s) => s.id === slotId)!.label, fee: SLOTS.find((s) => s.id === slotId)!.fee });
            showToast('Slot confirmed');
          }}
        >
          Confirm Slot
        </PrimaryButton>
        <div className="mx-auto mt-2 h-1 w-32 rounded-full bg-slate-900/20" />
      </div>
    </div>
  );
}
