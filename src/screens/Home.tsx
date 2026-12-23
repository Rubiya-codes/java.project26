import { useEffect, useMemo, useState } from 'react';
import { Search, Mic, SlidersHorizontal, MapPin, Truck, ChevronRight, Zap, ArrowRight } from 'lucide-react';
import { CATEGORIES, fmt } from '@/data';
import { useStore, fmtDate } from '@/store';
import { ProductCard, SectionHeader, Stars } from '@/components/ui';
import { BottomNav, StatusBar, NotifBell, ThemeToggle } from '@/components/chrome';

const BANNERS = [
  { title: 'Scheduled Delivery Week', sub: 'Pick any slot, zero slot fee', bg: 'from-brand-600 to-brand-800', emoji: 'astore' },
  { title: 'Fresh Grocery, On Time', sub: 'Daily morning slots available', bg: 'from-emerald-500 to-emerald-700', emoji: 'grocery' },
  { title: 'Big Gadget Days', sub: 'Up to 60% off electronics', bg: 'from-accent-500 to-accent-700', emoji: 'tech' },
];

function Banner({ i }: { i: number }) {
  const b = BANNERS[i];
  return (
    <div className={`flex h-36 shrink-0 flex-col justify-between rounded-2xl bg-gradient-to-br ${b.bg} p-5 text-white shadow-card`}>
      <div>
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">{b.emoji === 'astore' ? 'Limited time' : b.emoji === 'grocery' ? 'Daily slots' : 'Ends soon'}</span>
        <h3 className="mt-2 text-lg font-extrabold leading-snug">{b.title}</h3>
        <p className="text-xs text-white/85">{b.sub}</p>
      </div>
      <button className="flex items-center gap-1 self-start rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold text-slate-900">
        Shop now <ChevronRight size={12} />
      </button>
    </div>
  );
}

function Countdown() {
  const target = useMemo(() => {
    const d = new Date(2025, 11, 23, 23, 59, 59);
    return d.getTime();
  }, []);
  const [left, setLeft] = useState(0);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [target]);
  const h = Math.floor(left / 3600000);
  const m = Math.floor((left % 3600000) / 60000);
  const s = Math.floor((left % 60000) / 1000);
  const box = (v: number, l: string) => (
    <span className="flex flex-col items-center">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-slate-900 text-xs font-extrabold text-white tabular-nums">
        {String(v).padStart(2, '0')}
      </span>
      <span className="mt-0.5 text-[8px] font-bold uppercase text-slate-400">{l}</span>
    </span>
  );
  return (
    <span className="flex items-center gap-1">
      {box(h, 'hrs')}
      <span className="font-extrabold text-slate-400">:</span>
      {box(m, 'min')}
      <span className="font-extrabold text-slate-400">:</span>
      {box(s, 'sec')}
    </span>
  );
}

export default function HomeScreen() {
  const { slot, go, products, addToCart, wishlist, toggleWish, openProduct, cartCount, showToast } = useStore();
  const [banner, setBanner] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setBanner((b) => (b + 1) % BANNERS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const deals = products.slice(0, 6);
  const recs = products.slice(2, 10);

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <div className="bg-gradient-to-b from-brand-600 to-brand-700 pb-16">
        <StatusBar light />
        <div className="flex items-center justify-between px-4 pt-1">
          <div className="flex items-center gap-1 text-white">
            <MapPin size={14} className="text-accent-400" />
            <div>
              <p className="text-[10px] font-semibold text-brand-200">Deliver to</p>
              <p className="text-xs font-bold">Indiranagar, 560038</p>
            </div>
            <ChevronRight size={14} className="text-brand-200" />
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <NotifBell />
          </div>
        </div>

        <button
          onClick={() => go('listing')}
          className="mx-4 mt-3 flex h-12 items-center gap-2.5 rounded-xl bg-white px-4 shadow-card"
        >
          <Search size={18} className="text-slate-400" />
          <span className="flex-1 text-left text-sm text-slate-400">Search products, brands…</span>
          <Mic size={18} className="text-brand-600" />
          <span className="h-5 w-px bg-slate-200" />
          <SlidersHorizontal size={18} className="text-accent-500" />
        </button>
      </div>

      <div className="-mt-10 flex-1 pb-4">
        <div className="px-4">
          <button
            onClick={() => go('slot')}
            className="flex w-full items-center gap-3 rounded-2xl border border-brand-100 bg-white p-3.5 shadow-card"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Truck size={17} />
            </span>
            <span className="flex-1 text-left">
              <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-400">Deliver on</span>
              <span className="block text-sm font-extrabold text-slate-900">
                {slot ? `${fmtDate(slot.date)} · ${slot.slotLabel}` : 'Pick a slot'}
              </span>
            </span>
            <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-[11px] font-bold text-white">Change</span>
          </button>
        </div>

        <div className="mt-4 px-4">
          <div className="relative">
            <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory">
              {BANNERS.map((_, i) => (
                <div key={i} className="w-full shrink-0 snap-center">
                  <Banner i={i} />
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex justify-center gap-1.5">
              {BANNERS.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all ${i === banner ? 'w-5 bg-brand-600' : 'w-1.5 bg-slate-300'}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <SectionHeader title="Shop by category" action="See all" onAction={() => go('listing')} />
          <div className="flex gap-2 overflow-x-auto no-scrollbar px-4">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => go('listing')}
                className="flex w-[72px] shrink-0 flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white p-3 shadow-card transition-transform active:scale-95"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <span className="text-base font-extrabold">{c.name[0]}</span>
                </span>
                <span className="text-[10px] font-bold text-slate-700">{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between rounded-2xl bg-slate-900 p-4">
            <div>
              <p className="flex items-center gap-1.5 text-sm font-extrabold text-white">
                <Zap size={15} className="fill-accent-400 text-accent-400" /> Deals of the Day
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">Ends in</p>
              <div className="mt-1">
                <Countdown />
              </div>
            </div>
            <button onClick={() => go('listing')} className="self-end rounded-lg bg-accent-500 px-3.5 py-2 text-[11px] font-bold text-white">
              View all
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar px-4">
            {deals.map((p) => (
              <div key={p.id} className="w-[150px] shrink-0">
                <ProductCard
                  product={p}
                  onOpen={() => openProduct(p)}
                  onAdd={() => (p.stock ? addToCart(p) : showToast('We will notify you when back in stock'))}
                  wish={wishlist.includes(p.id)}
                  onWish={() => toggleWish(p.id)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <SectionHeader title="Recommended for you" />
          <div className="grid grid-cols-2 gap-3 px-4">
            {recs.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpen={() => openProduct(p)}
                onAdd={() => (p.stock ? addToCart(p) : showToast('We will notify you when back in stock'))}
                wish={wishlist.includes(p.id)}
                onWish={() => toggleWish(p.id)}
              />
            ))}
          </div>
        </div>

        <button onClick={() => go('slot')} className="mx-4 mt-6 flex w-[calc(100%-32px)] items-center gap-3 rounded-2xl border border-accent-200 bg-accent-50 p-4">
          <Truck size={18} className="text-accent-500" />
          <span className="flex-1 text-left text-xs font-bold text-accent-700">Want it on your schedule? Pick a slot</span>
          <ArrowRight size={16} className="text-accent-500" />
        </button>
        {cartCount > 0 && (
          <p className="mt-4 text-center text-[11px] text-slate-400">
            {cartCount} item{cartCount > 1 ? 's' : ''} in cart · free delivery above {fmt(499)}
          </p>
        )}
        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-slate-400">
          <Stars rating={4.8} /> 2.4M happy shoppers
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
