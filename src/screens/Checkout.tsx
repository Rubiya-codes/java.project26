import { useState } from 'react';
import { Check, MapPin, Truck, Wallet, ChevronDown, ShieldCheck, Smartphone, CreditCard, Banknote } from 'lucide-react';
import { fmt } from '@/data';
import { useStore, fmtDate } from '@/store';
import { PrimaryButton } from '@/components/ui';
import { TopBar, StatusBar } from '@/components/chrome';

const STEPS = ['Address', 'Slot', 'Payment', 'Review'];

function Stepper({ current }: { current: number }) {
  return (
    <div className="flex items-center px-6 py-4">
      {STEPS.map((s, i) => (
        <div key={s} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center gap-1">
            <div
              className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold ${
                i < current ? 'bg-brand-600 text-white' : i === current ? 'border-2 border-brand-600 bg-white text-brand-600' : 'border-2 border-slate-200 bg-white text-slate-400'
              }`}
            >
              {i < current ? <Check size={12} strokeWidth={3} /> : i + 1}
            </div>
            <span className={`text-[9px] font-bold ${i <= current ? 'text-brand-700' : 'text-slate-400'}`}>{s}</span>
          </div>
          {i < STEPS.length - 1 && <div className={`mx-1 -mt-4 h-0.5 flex-1 rounded ${i < current ? 'bg-brand-600' : 'bg-slate-200'}`} />}
        </div>
      ))}
    </div>
  );
}

const ADDRESS = {
  name: 'Aarav Sharma',
  line: 'Flat 4B, Green Meadows Apartments, 12th Main Road, Indiranagar',
  city: 'Bengaluru, 560038',
  phone: '+91 98450 12345',
};

function AddressCard({ selected, onClick }: { selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
        selected ? 'border-brand-600 bg-brand-50/60 ring-1 ring-brand-600' : 'border-slate-200 bg-white'
      }`}
    >
      <span className={`mt-0.5 grid h-5 w-5 place-items-center rounded-full border-2 ${selected ? 'border-brand-600' : 'border-slate-300'}`}>
        {selected && <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
      </span>
      <span className="flex-1">
        <span className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-900">{ADDRESS.name}</span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500">HOME</span>
        </span>
        <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">
          {ADDRESS.line}, {ADDRESS.city}
        </span>
        <span className="mt-0.5 block text-[11px] font-semibold text-slate-600">{ADDRESS.phone}</span>
      </span>
    </button>
  );
}

export default function CheckoutScreen() {
  const { cart, cartTotal, slot, go, placeOrder } = useStore();
  const [step, setStep] = useState(0);
  const [addr, setAddr] = useState(0);
  const [pay, setPay] = useState<'upi' | 'card' | 'cod' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState('');
  const [card, setCard] = useState({ num: '', exp: '', cvv: '' });
  const [payError, setPayError] = useState<string | null>(null);

  const slotFee = slot?.fee ?? 0;
  const delivery = 49;
  const total = cartTotal + slotFee + delivery;

  const canNext = () => {
    if (step === 0) return true;
    if (step === 2)
      return pay === 'cod' || pay === 'wallet' || (pay === 'upi' ? upiId.includes('@') : card.num.replace(/\s/g, '').length >= 12 && card.exp.length >= 4 && card.cvv.length >= 3);
    return true;
  };

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <StatusBar />
      <TopBar title="Checkout" />
      <Stepper current={step} />

      <div className="flex-1 space-y-4 p-4">
        {step === 0 && (
          <div className="animate-fade-up space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">Delivery address</h2>
              <button className="text-xs font-bold text-brand-600">+ Add new</button>
            </div>
            <AddressCard selected={addr === 0} onClick={() => setAddr(0)} />
            <AddressCard selected={addr === 1} onClick={() => setAddr(1)} />
          </div>
        )}

        {step === 1 && (
          <div className="animate-fade-up space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Scheduled slot</h2>
            <button
              onClick={() => go('slot')}
              className="flex w-full items-center gap-3 rounded-2xl bg-brand-600 p-4 text-left text-white"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
                <Truck size={18} />
              </span>
              <span className="flex-1">
                {slot ? (
                  <>
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-brand-200">Arriving</span>
                    <span className="block text-sm font-bold">{fmtDate(slot.date)}, {slot.slotLabel}</span>
                  </>
                ) : (
                  <span className="block text-sm font-bold">Choose a delivery slot</span>
                )}
              </span>
              <span className="text-xs font-bold">Edit</span>
            </button>
            <p className="px-1 text-[11px] text-slate-500">Free rescheduling until 6 hours before your slot.</p>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-up space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Payment method</h2>
            {(
              [
                ['upi', 'UPI', Smartphone],
                ['card', 'Credit / Debit Card', CreditCard],
                ['cod', 'Cash on Delivery', Banknote],
                ['wallet', 'Delivio Wallet · ' + fmt(1200), Wallet],
              ] as const
            ).map(([id, label, Icon]) => (
              <div key={id} className="overflow-hidden rounded-2xl bg-white shadow-card">
                <button
                  onClick={() => {
                    setPay(id);
                    setPayError(null);
                  }}
                  className="flex w-full items-center gap-3 p-4"
                >
                  <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${pay === id ? 'border-brand-600' : 'border-slate-300'}`}>
                    {pay === id && <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
                  </span>
                  <Icon size={18} className="text-slate-600" />
                  <span className="flex-1 text-left text-sm font-semibold text-slate-800">{label}</span>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform ${pay === id ? 'rotate-180' : ''}`} />
                </button>
                {pay === 'upi' && id === 'upi' && (
                  <div className="border-t border-slate-100 p-4">
                    <input
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                      className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                )}
                {pay === 'card' && id === 'card' && (
                  <div className="space-y-2.5 border-t border-slate-100 p-4">
                    <input
                      value={card.num}
                      onChange={(e) => setCard({ ...card, num: e.target.value })}
                      placeholder="Card number"
                      inputMode="numeric"
                      className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                    <div className="flex gap-2.5">
                      <input
                        value={card.exp}
                        onChange={(e) => setCard({ ...card, exp: e.target.value })}
                        placeholder="MM / YY"
                        className="h-11 flex-1 rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                      />
                      <input
                        value={card.cvv}
                        onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                        placeholder="CVV"
                        inputMode="numeric"
                        className="h-11 w-28 rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
            {payError && <p className="rounded-xl bg-red-50 p-3 text-center text-xs font-semibold text-red-600">{payError}</p>}
            <div className="flex items-center gap-2 px-1 text-[11px] text-slate-500">
              <ShieldCheck size={14} className="text-emerald-500" /> Payments are encrypted and secure
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-up space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Order review</h2>
            <div className="rounded-2xl bg-white p-4 shadow-card">
              {cart.map((i) => (
                <div key={i.product.id} className="flex items-center gap-3 border-b border-slate-100 py-2 last:border-0">
                  <img src={i.product.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-800">{i.product.name}</p>
                    <p className="text-[10px] text-slate-400">Qty {i.qty}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-900">{fmt(i.product.price * i.qty)}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
              <MapPin size={18} className="text-brand-600" />
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-900">{ADDRESS.name}</p>
                <p className="text-[10px] text-slate-500">{ADDRESS.city}</p>
              </div>
              <button onClick={() => setStep(0)} className="text-xs font-bold text-brand-600">Change</button>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
              <Truck size={18} className="text-brand-600" />
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-900">{slot ? fmtDate(slot.date) : 'No slot chosen'}</p>
                <p className="text-[10px] text-slate-500">{slot?.slotLabel}</p>
              </div>
              <button onClick={() => setStep(1)} className="text-xs font-bold text-brand-600">Change</button>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-card">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold">{fmt(cartTotal)}</span>
              </div>
              <div className="flex justify-between py-1 text-xs text-slate-600">
                <span>Slot fee + delivery</span>
                <span className="font-semibold">{fmt(slotFee + delivery)}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-dashed pt-2 text-sm font-extrabold text-slate-900">
                <span>Total</span>
                <span>{fmt(total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 mt-auto border-t border-slate-100 bg-white p-4 pb-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm text-slate-500">{step === 3 ? 'Payable' : 'Step ' + (step + 1) + ' of 4'}</span>
          <span className="text-lg font-extrabold text-slate-900">{step === 3 ? fmt(total) : STEPS[step]}</span>
        </div>
        <PrimaryButton
          onClick={() => {
            if (step < 3) {
              if (step === 2 && !canNext()) {
                setPayError(pay === 'upi' ? 'Enter a valid UPI ID, e.g. name@upi' : 'Enter complete card details');
                return;
              }
              setStep(step + 1);
            } else placeOrder();
          }}
        >
          {step === 3 ? 'Place Order' : 'Continue'}
        </PrimaryButton>
      </div>
      <div className="mx-auto mb-1.5 h-1 w-32 rounded-full bg-slate-900/20" />
    </div>
  );
}
