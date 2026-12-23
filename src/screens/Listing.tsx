import { useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  ArrowUpDown,
  Heart,
  Plus,
  Star,
  X,
  Zap,
} from 'lucide-react';
import { fmt, discountPct, type Product } from '@/data';
import { useStore } from '@/store';
import { BottomSheet, StatusBar } from '@/components/chrome';
import { Stars, PrimaryButton, EmptyState } from '@/components/ui';

type Sort = 'popular' | 'price-asc' | 'price-desc' | 'rating';

function SortSheet({ open, current, onPick, onClose }: { open: boolean; current: Sort; onPick: (s: Sort) => void; onClose: () => void }) {
  if (!open) return null;
  const opts: [Sort, string][] = [
    ['popular', 'Popularity'],
    ['price-asc', 'Price: Low to High'],
    ['price-desc', 'Price: High to Low'],
    ['rating', 'Customer rating'],
  ];
  return (
    <BottomSheet title="Sort by" onClose={onClose}>
      <div className="space-y-1">
        {opts.map(([id, label]) => (
          <button
            key={id}
            onClick={() => {
              onPick(id);
              onClose();
            }}
            className={`flex h-12 w-full items-center justify-between rounded-xl px-4 text-sm font-semibold ${
              current === id ? 'bg-brand-50 text-brand-700' : 'text-slate-700'
            }`}
          >
            {label} {current === id && <Star size={14} className="fill-brand-600 text-brand-600" />}
          </button>
        ))}
      </div>
    </BottomSheet>
  );
}

function FilterSheet({ onClose }: { onClose: () => void }) {
  const [maxPrice, setMaxPrice] = useState(3000);
  const [brands, setBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [schedOnly, setSchedOnly] = useState(false);
  const allBrands = ['SoundCore', 'StrideX', 'Pebble', 'FarmFresh', 'GlowUp'];
  return (
    <BottomSheet title="Filters" onClose={onClose}>
      <div className="space-y-6 pb-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">Max price</span>
            <span className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">{fmt(maxPrice)}</span>
          </div>
          <input
            type="range"
            min={199}
            max={9000}
            step={100}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-brand-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>₹199</span>
            <span>₹9,000</span>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold text-slate-800">Brand</p>
          <div className="flex flex-wrap gap-2">
            {allBrands.map((b) => (
              <button
                key={b}
                onClick={() => setBrands((s) => (s.includes(b) ? s.filter((x) => x !== b) : [...s, b]))}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
                  brands.includes(b) ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 text-slate-600'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold text-slate-800">Customer rating</p>
          <div className="flex gap-2">
            {[4.5, 4.0, 3.5].map((r) => (
              <button
                key={r}
                onClick={() => setMinRating(minRating === r ? 0 : r)}
                className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
                  minRating === r ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 text-slate-600'
                }`}
              >
                <Star size={11} className={minRating === r ? 'fill-white text-white' : 'fill-accent-400 text-accent-400'} /> {r}+
              </button>
            ))}
          </div>
        </div>
        {(['In stock only', 'Available for scheduled delivery'] as const).map((label, idx) => {
          const on = idx === 1 ? schedOnly : true;
          return (
            <button
              key={label}
              onClick={() => idx === 1 && setSchedOnly(!schedOnly)}
              className="flex w-full items-center justify-between rounded-2xl border border-slate-200 p-3.5"
            >
              <span className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                {idx === 1 && <Zap size={13} className="text-accent-500" />} {label}
              </span>
              <span className={`relative h-5 w-9 rounded-full transition-colors ${on ? 'bg-brand-600' : 'bg-slate-200'}`}>
                <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${on ? 'left-[18px]' : 'left-0.5'}`} />
              </span>
            </button>
          );
        })}
        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="h-12 flex-1 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-700">
            Clear all
          </button>
          <PrimaryButton className="flex-1 bg-brand-600" onClick={onClose}>
            Apply filters
          </PrimaryButton>
        </div>
      </div>
    </BottomSheet>
  );
}

export default function ListingScreen() {
  const { products, addToCart, wishlist, toggleWish, openProduct } = useStore();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState<Sort>('popular');
  const [showSort, setShowSort] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [query, setQuery] = useState('');

  const list = [...products]
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) =>
      sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : sort === 'rating' ? b.rating - a.rating : b.reviews - a.reviews
    );

  const ListCard = ({ p }: { p: Product }) => (
    <div className="flex gap-3 rounded-2xl bg-white p-3 shadow-card">
      <img onClick={() => openProduct(p)} src={p.image} alt={p.name} className="h-24 w-24 cursor-pointer rounded-xl object-cover" />
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <p onClick={() => openProduct(p)} className="cursor-pointer text-sm font-semibold leading-snug text-slate-900">{p.name}</p>
          <button onClick={() => toggleWish(p.id)} aria-label="Wishlist" className="p-1">
            <Heart size={16} className={wishlist.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-slate-300'} />
          </button>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <Stars rating={p.rating} />
          <span className="text-[10px] text-slate-400">({p.reviews.toLocaleString()})</span>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-base font-extrabold text-slate-900">{fmt(p.price)}</span>
          <span className="text-xs text-slate-400 line-through">{fmt(p.mrp)}</span>
          <span className="text-[11px] font-bold text-emerald-600">{discountPct(p)}% off</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className={`text-[10px] font-bold ${p.stock === 0 ? 'text-red-500' : p.stock < 6 ? 'text-accent-600' : 'text-emerald-600'}`}>
            {p.stock === 0 ? 'Out of stock' : p.stock < 6 ? `Only ${p.stock} left` : 'In stock'}
          </span>
          <button
            disabled={p.stock === 0}
            onClick={() => addToCart(p)}
            className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white disabled:bg-slate-200"
            aria-label="Add to cart"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <StatusBar />
      <div className="sticky top-0 z-30 border-b border-slate-100 bg-white px-4 pb-3 pt-2">
        <div className="flex h-11 items-center gap-2 rounded-xl bg-slate-100 px-3">
          <Search size={16} className="text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search in All Categories"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear search">
              <X size={14} className="text-slate-400" />
            </button>
          )}
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <button onClick={() => setShowSort(true)} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-700">
            <ArrowUpDown size={12} /> Sort
          </button>
          <button onClick={() => setShowFilter(true)} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-700">
            <SlidersHorizontal size={12} /> Filters
          </button>
          <span className="flex-1" />
          <div className="flex items-center rounded-lg border border-slate-200 p-0.5">
            {(['grid', 'list'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                aria-label={v + ' view'}
                className={`grid h-7 w-8 place-items-center rounded-md ${view === v ? 'bg-brand-600 text-white' : 'text-slate-400'}`}
              >
                {v === 'grid' ? <LayoutGrid size={14} /> : <List size={14} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="px-4 pt-3 text-[11px] font-semibold text-slate-400">{list.length} products found</p>
      <div className="flex-1 p-4">
        {list.length === 0 ? (
          <EmptyState icon={<Search size={32} />} title="No products found" body="Try a different keyword or clear your filters." cta="Clear search" onCta={() => setQuery('')} />
        ) : view === 'grid' ? (
          <div className="grid grid-cols-2 gap-3">
            {list.map((p) => {
              const out = p.stock === 0;
              return (
                <div key={p.id} className="overflow-hidden rounded-2xl bg-white shadow-card">
                  <div className="relative cursor-pointer" onClick={() => openProduct(p)}>
                    <img src={p.image} alt={p.name} className="h-32 w-full object-cover" />
                    {discountPct(p) >= 30 && (
                      <span className="absolute left-2 top-2 rounded-md bg-accent-500 px-1.5 py-0.5 text-[10px] font-bold text-white">{discountPct(p)}% OFF</span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWish(p.id);
                      }}
                      aria-label="Wishlist"
                      className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/90 shadow"
                    >
                      <Heart size={14} className={wishlist.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'} />
                    </button>
                    {out && <div className="absolute inset-0 grid place-items-center bg-white/60"><span className="rounded-full bg-slate-900/80 px-3 py-1 text-[10px] font-bold text-white">Out of stock</span></div>}
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-xs font-semibold text-slate-800">{p.name}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">{fmt(p.price)}</span>
                      <Stars rating={p.rating} />
                    </div>
                    <button
                      disabled={out}
                      onClick={() => addToCart(p)}
                      className="mt-2 h-9 w-full rounded-lg border border-brand-600 text-xs font-bold text-brand-600 hover:bg-brand-600 hover:text-white disabled:border-slate-200 disabled:text-slate-300 disabled:hover:bg-white"
                    >
                      {out ? 'Notify me' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {list.map((p) => (
              <ListCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </div>
      <SortSheet open={showSort} current={sort} onPick={setSort} onClose={() => setShowSort(false)} />
      {showFilter && <FilterSheet onClose={() => setShowFilter(false)} />}
      <div className="sticky bottom-0 bg-slate-50">
        <div className="mx-auto mb-1.5 h-1 w-32 rounded-full bg-slate-900/20" />
      </div>
    </div>
  );
}
