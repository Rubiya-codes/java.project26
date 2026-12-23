import { useState } from 'react';
import {
  Heart,
  Share2,
  ChevronLeft,
  Minus,
  Plus,
  Check,
  Truck,
  CalendarClock,
  ShieldCheck,
  RotateCcw,
  Star,
} from 'lucide-react';
import { fmt, discountPct, SLOTS } from '@/data';
import { useStore, fmtDate } from '@/store';
import { Stars, Badge } from '@/components/ui';
import { StatusBar } from '@/components/chrome';

const TABS = ['Details', 'Specs', 'Reviews'] as const;

export default function ProductScreen() {
  const { activeProduct: p, go, addToCart, wishlist, toggleWish, slot, showToast } = useStore();
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<(typeof TABS)[number]>('Details');
  const [color, setColor] = useState(0);
  if (!p) return null;

  const out = p.stock === 0;
  const low = p.stock > 0 && p.stock < 6;
  const gallery = [p.image, p.image, p.image];
  const wish = wishlist.includes(p.id);

  return (
    <div className="flex min-h-full flex-col bg-white">
      <StatusBar />
      <div className="relative">
        <img src={gallery[img]} alt={p.name} className="h-80 w-full object-cover" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <button onClick={() => go('home')} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-card">
            <ChevronLeft size={20} className="text-slate-700" />
          </button>
          <div className="flex gap-2">
            <button aria-label="Share" onClick={() => showToast('Link copied')} className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-card">
              <Share2 size={17} className="text-slate-700" />
            </button>
            <button aria-label="Wishlist" onClick={() => toggleWish(p.id)} className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-card">
              <Heart size={17} className={wish ? 'fill-red-500 text-red-500' : 'text-slate-700'} />
            </button>
          </div>
        </div>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {gallery.map((_, i) => (
            <button
              key={i}
              onClick={() => setImg(i)}
              aria-label={'Image ' + (i + 1)}
              className={`h-1.5 rounded-full transition-all ${i === img ? 'w-5 bg-brand-600' : 'w-1.5 bg-slate-300'}`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 px-4 pb-44 pt-4">
        <div className="flex items-center gap-2">
          <Badge tone="indigo">{p.brand}</Badge>
          {p.scheduledOnly && <Badge tone="orange">Scheduled delivery</Badge>}
        </div>
        <h1 className="mt-2 text-lg font-extrabold leading-snug text-slate-900">{p.name}</h1>
        <div className="mt-1.5 flex items-center gap-2">
          <Stars rating={p.rating} />
          <span className="text-xs font-semibold text-slate-500">{p.reviews.toLocaleString()} reviews</span>
        </div>

        <div className="mt-3 flex items-end gap-2">
          <span className="text-[26px] font-extrabold leading-none text-slate-900">{fmt(p.price)}</span>
          <span className="text-sm text-slate-400 line-through">{fmt(p.mrp)}</span>
          <span className="text-sm font-extrabold text-emerald-600">{discountPct(p)}% off</span>
        </div>
        <p className="mt-1 text-[11px] text-slate-400">Inclusive of all taxes</p>

        <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5">
          <span className={`h-2 w-2 rounded-full ${out ? 'bg-red-500' : low ? 'bg-accent-500' : 'bg-emerald-500'}`} />
          <span className={`text-xs font-bold ${out ? 'text-red-600' : low ? 'text-accent-600' : 'text-emerald-600'}`}>
            {out ? 'Out of stock' : low ? `Hurry, only ${p.stock} left` : 'In stock'}
          </span>
          {low && !out && <span className="ml-auto text-[10px] text-slate-400">restocking soon</span>}
        </div>

        <div className="mt-5">
          <p className="text-xs font-bold text-slate-900">Choose colour</p>
          <div className="mt-2 flex gap-2.5">
            {['bg-slate-900', 'bg-brand-600', 'bg-accent-500', 'bg-emerald-500'].map((c, i) => (
              <button
                key={c}
                onClick={() => setColor(i)}
                aria-label={'Colour ' + (i + 1)}
                className={`grid h-9 w-9 place-items-center rounded-full ring-2 ring-offset-2 ${c} ${color === i ? 'ring-slate-900' : 'ring-transparent'}`}
              >
                {color === i && <Check size={14} className="text-white" strokeWidth={3} />}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <p className="text-xs font-bold text-slate-900">Quantity</p>
          <div className="flex items-center gap-3 rounded-full border border-slate-200 px-2 py-1">
            <button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-6 w-6 place-items-center rounded-full bg-slate-100">
              <Minus size={12} />
            </button>
            <span className="min-w-4 text-center text-sm font-bold">{qty}</span>
            <button aria-label="Increase" onClick={() => setQty(qty + 1)} className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white">
              <Plus size={12} />
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-brand-100 bg-brand-50/60 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarClock size={16} className="text-brand-600" />
              <p className="text-xs font-bold text-slate-900">Delivery estimate</p>
            </div>
            {slot && <Badge tone="green">Slot chosen</Badge>}
          </div>
          <p className="mt-2 text-sm font-extrabold text-brand-700">
            {slot ? `Get it ${fmtDate(slot.date)}, ${slot.slotLabel}` : 'Get it as early as Sat, 27 Dec'}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">Choose from 4 slots daily · free rescheduling until 6 hrs before</p>
          <button
            onClick={() => go('slot')}
            className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 text-xs font-bold text-white"
          >
            <Truck size={14} /> Schedule your delivery
          </button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          {[
            [RotateCcw, '7-day returns'],
            [ShieldCheck, '1-yr warranty'],
            [Truck, 'Free delivery'],
          ].map(([Icon, label], i) => {
            const I = Icon as typeof RotateCcw;
            return (
              <div key={i} className="rounded-xl border border-slate-100 p-3">
                <I size={16} className="mx-auto text-brand-600" />
                <p className="mt-1 text-[10px] font-semibold text-slate-600">{label as string}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6">
          <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`h-9 flex-1 rounded-lg text-xs font-bold transition-all ${tab === t ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-3 animate-fade-in text-xs leading-relaxed text-slate-600">
            {tab === 'Details' && <p>{p.description}</p>}
            {tab === 'Specs' && (
              <ul className="space-y-2">
                {[
                  ['Brand', p.brand],
                  ['Category', p.category],
                  ['Stock', p.stock + ' units'],
                  ['SKU', 'DLV-' + p.id.toUpperCase() + '-2025'],
                ].map(([k, v]) => (
                  <li key={k} className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{k}</span>
                    <span className="font-semibold capitalize text-slate-800">{v}</span>
                  </li>
                ))}
              </ul>
            )}
            {tab === 'Reviews' && (
              <div className="space-y-3">
                {[
                  ['Priya M.', 5, 'Exactly as described. Loved the scheduled evening slot!'],
                  ['Rahul K.', 4, 'Good quality. Delivery arrived right on time.'],
                ].map(([name, r, text]) => (
                  <div key={name as string} className="rounded-xl bg-slate-50 p-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{name as string}</span>
                      <span className="flex gap-0.5">
                        {Array.from({ length: r as number }).map((_, i) => (
                          <Star key={i} size={10} className="fill-accent-400 text-accent-400" />
                        ))}
                      </span>
                    </div>
                    <p className="mt-1">{text as string}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 mt-auto border-t border-slate-100 bg-white/95 p-4 pb-6 backdrop-blur">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400">Total price</p>
            <p className="text-lg font-extrabold text-slate-900">{fmt(p.price * qty)}</p>
          </div>
          {slot ? (
            <Badge tone="indigo">{fmtDate(slot.date)} · {slot.slotLabel}</Badge>
          ) : (
            <button onClick={() => go('slot')} className="text-xs font-bold text-brand-600">Pick a slot</button>
          )}
        </div>
        <div className="flex gap-3">
          <button
            disabled={out}
            onClick={() => addToCart(p)}
            className="h-12 flex-1 rounded-xl border-2 border-brand-600 text-sm font-bold text-brand-600 disabled:border-slate-200 disabled:text-slate-300"
          >
            {out ? 'Out of stock' : 'Add to Cart'}
          </button>
          <button
            disabled={out}
            onClick={() => {
              addToCart(p);
              go('checkout');
            }}
            className="h-12 flex-1 rounded-xl bg-accent-500 text-sm font-bold text-white disabled:bg-slate-200"
          >
            Buy Now
          </button>
        </div>
        <p className="mt-2 text-center text-[10px] text-slate-400">Slots {SLOTS.length}x daily in your area</p>
      </div>
      <div className="sticky bottom-0 bg-white">
        <div className="mx-auto h-1 w-32 rounded-full bg-slate-900/20" />
      </div>
    </div>
  );
}
