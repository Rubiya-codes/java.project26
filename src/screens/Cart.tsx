import { useState } from 'react';
import { Minus, Plus, Trash2, Ticket, Truck, ChevronRight, ShoppingBag, Lock } from 'lucide-react';
import { fmt, type CartItem } from '@/data';
import { useStore } from '@/store';
import { EmptyState, PrimaryButton } from '@/components/ui';
import { TopBar, BottomNav, StatusBar } from '@/components/chrome';
import { BottomSheet } from '@/components/chrome';
import { fmtDate } from '@/store';

const COUPONS: Record<string, number> = { SAVE10: 0.1, FIRST50: 0.15 };

export function CouponSheet({ onApply, onClose }: { onApply: (code: string) => void; onClose: () => void }) {
  return (
    <BottomSheet title="Apply coupon" onClose={onClose}>
      <div className="space-y-3">
        {Object.keys(COUPONS).map((code) => (
          <div key={code} className="flex items-center justify-between rounded-2xl border border-dashed border-brand-300 bg-brand-50 p-4">
            <div>
              <p className="text-sm font-extrabold text-brand-700">{code}</p>
              <p className="text-[11px] text-slate-500">Extra {COUPONS[code] * 100}% off your order</p>
            </div>
            <button
              onClick={() => {
                onApply(code);
                onClose();
              }}
              className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-bold text-white"
            >
              Apply
            </button>
          </div>
        ))}
      </div>
    </BottomSheet>
  );
}

export function CartItemRow({ item, onQty }: { item: CartItem; onQty: (qty: number) => void }) {
  const { product } = item;
  return (
    <div className="flex gap-3 rounded-2xl bg-white p-3 shadow-card">
      <img src={product.image} alt={product.name} className="h-20 w-20 rounded-xl object-cover" />
      <div className="flex-1">
        <p className="text-sm font-semibold leading-snug text-slate-900">{product.name}</p>
        <p className="mt-0.5 text-[10px] font-medium text-slate-400">{product.brand}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-bold text-slate-900">{fmt(product.price)}</span>
          <span className="text-xs text-slate-400 line-through">{fmt(product.mrp)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-3 rounded-full border border-slate-200 px-2 py-1">
            <button aria-label="Decrease quantity" onClick={() => onQty(item.qty - 1)} className="grid h-6 w-6 place-items-center rounded-full bg-slate-100">
              <Minus size={12} className="text-slate-600" />
            </button>
            <span className="min-w-4 text-center text-sm font-bold text-slate-900">{item.qty}</span>
            <button aria-label="Increase quantity" onClick={() => onQty(item.qty + 1)} className="grid h-6 w-6 place-items-center rounded-full bg-brand-600">
              <Plus size={12} className="text-white" />
            </button>
          </div>
          <button aria-label="Remove item" onClick={() => onQty(0)} className="grid h-8 w-8 place-items-center rounded-full bg-red-50">
            <Trash2 size={14} className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CartScreen() {
  const { cart, setQty, cartTotal, slot, go } = useStore();
  const [coupon, setCoupon] = useState<string | null>(null);
  const [showCoupons, setShowCoupons] = useState(false);

  const discount = coupon ? Math.round(cartTotal * COUPONS[coupon]) : 0;
  const slotFee = slot?.fee ?? 0;
  const delivery = cart.length ? 49 : 0;
  const total = cartTotal - discount + slotFee + delivery;

  return (
    <div className="flex min-h-full flex-col">
      <StatusBar />
      <TopBar title={`My Cart (${cart.length})`} />
      {cart.length === 0 ? (
        <>
          <EmptyState
            icon={<ShoppingBag size={36} />}
            title="Your cart is empty"
            body="Browse products and schedule a delivery slot that works for you."
            cta="Start shopping"
            onCta={() => go('home')}
          />
          <BottomNav />
        </>
      ) : (
        <>
          <div className="flex-1 space-y-3 p-4">
            {slot ? (
              <button
                onClick={() => go('slot')}
                className="flex w-full items-center gap-3 rounded-2xl bg-brand-600 p-4 text-left text-white shadow-card"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
                  <Truck size={18} />
                </span>
                <span className="flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-brand-200">Scheduled delivery</span>
                  <span className="block text-sm font-bold">
                    {fmtDate(slot.date)}, {slot.slotLabel}
                  </span>
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-white">
                  Change <ChevronRight size={14} />
                </span>
              </button>
            ) : (
              <button
                onClick={() => go('slot')}
                className="flex w-full items-center gap-3 rounded-2xl border-2 border-dashed border-accent-400 bg-accent-50 p-4 text-left"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-500 text-white">
                  <Truck size={18} />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-bold text-accent-700">Choose delivery slot</span>
                  <span className="block text-[10px] text-accent-600">Pick an exact date & time for this order</span>
                </span>
                <ChevronRight size={16} className="text-accent-500" />
              </button>
            )}

            {cart.map((item) => (
              <CartItemRow key={item.product.id} item={item} onQty={(q) => setQty(item.product.id, q)} />
            ))}

            <button
              onClick={() => setShowCoupons(true)}
              className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card"
            >
              <Ticket size={18} className="text-accent-500" />
              <span className="flex-1 text-left text-sm font-semibold text-slate-800">
                {coupon ? `Coupon ${coupon} applied` : 'Apply coupon'}
              </span>
              {coupon ? (
                <span className="text-xs font-bold text-emerald-600">-{fmt(discount)}</span>
              ) : (
                <ChevronRight size={16} className="text-slate-400" />
              )}
            </button>

            <div className="rounded-2xl bg-white p-4 shadow-card">
              <p className="mb-3 text-sm font-bold text-slate-900">Price details</p>
              {[
                ['Subtotal', fmt(cartTotal)],
                ['Coupon discount', discount ? `-${fmt(discount)}` : '—'],
                ['Slot fee', slotFee ? fmt(slotFee) : 'Free'],
                ['Delivery fee', fmt(delivery)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-1 text-xs text-slate-600">
                  <span>{k}</span>
                  <span className="font-semibold text-slate-800">{v}</span>
                </div>
              ))}
              <div className="mt-2 flex justify-between border-t border-dashed border-slate-200 pt-2.5 text-sm font-extrabold text-slate-900">
                <span>Total</span>
                <span>{fmt(total)}</span>
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 mt-auto border-t border-slate-100 bg-white p-4 pb-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-slate-500">Total payable</span>
              <span className="text-lg font-extrabold text-slate-900">{fmt(total)}</span>
            </div>
            <PrimaryButton onClick={() => go('checkout')}>
              <Lock size={14} /> Proceed to Checkout
            </PrimaryButton>
            <div className="mx-auto mt-2 h-1 w-32 rounded-full bg-slate-900/20" />
          </div>
        </>
      )}
      {showCoupons && <CouponSheet onApply={(c) => setCoupon(c)} onClose={() => setShowCoupons(false)} />}
    </div>
  );
}
