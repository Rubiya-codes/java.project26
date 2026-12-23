import { type ReactNode } from 'react';
import { Heart, Star } from 'lucide-react';
import { type Product, fmt, discountPct } from '@/data';

export function Chip({
  children,
  active,
  onClick,
  className = '',
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all ${
        active
          ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
          : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = 'indigo',
  className = '',
}: {
  children: ReactNode;
  tone?: 'indigo' | 'orange' | 'green' | 'red' | 'slate';
  className?: string;
}) {
  const tones: Record<string, string> = {
    indigo: 'bg-brand-50 text-brand-700',
    orange: 'bg-accent-50 text-accent-700',
    green: 'bg-emerald-50 text-emerald-700',
    red: 'bg-red-50 text-red-600',
    slate: 'bg-slate-100 text-slate-500',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-bold text-emerald-700">
      <Star size={size} className="fill-emerald-600 text-emerald-600" /> {rating.toFixed(1)}
    </span>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="mb-3 flex items-center justify-between px-4">
      <h2 className="text-[15px] font-bold text-slate-900">{title}</h2>
      {action && (
        <button onClick={onAction} className="text-xs font-semibold text-brand-600">
          {action}
        </button>
      )}
    </div>
  );
}

export function ProductCard({ product, onOpen, onAdd, wish, onWish }: {
  product: Product;
  onOpen: () => void;
  onAdd: () => void;
  wish: boolean;
  onWish: () => void;
}) {
  const out = product.stock === 0;
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-white shadow-card">
      <div className="relative cursor-pointer" onClick={onOpen}>
        <img src={product.image} alt={product.name} className="h-32 w-full object-cover" />
        {discountPct(product) >= 30 && (
          <span className="absolute left-2 top-2 rounded-md bg-accent-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
            {discountPct(product)}% OFF
          </span>
        )}
        <button
          aria-label="Add to wishlist"
          onClick={(e) => {
            e.stopPropagation();
            onWish();
          }}
          className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/90 shadow"
        >
          <Heart size={14} className={wish ? 'fill-red-500 text-red-500' : 'text-slate-400'} />
        </button>
        {out && <div className="absolute inset-0 grid place-items-center bg-white/60"><span className="rounded-full bg-slate-900/80 px-3 py-1 text-[10px] font-bold text-white">Out of stock</span></div>}
      </div>
      <div className="p-2.5">
        <p className="truncate text-xs font-semibold text-slate-800">{product.name}</p>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-sm font-bold text-slate-900">{fmt(product.price)}</span>
          <Stars rating={product.rating} />
        </div>
        {product.scheduledOnly && <Badge tone="indigo" className="mt-1.5">Scheduled delivery</Badge>}
        <button
          disabled={out}
          onClick={onAdd}
          className="mt-2 h-9 w-full rounded-lg border border-brand-600 text-xs font-bold text-brand-600 transition-colors hover:bg-brand-600 hover:text-white disabled:border-slate-200 disabled:text-slate-300 disabled:hover:bg-white"
        >
          {out ? 'Notify me' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-slate-200/70 ${className}`} />;
}

export function EmptyState({ icon, title, body, cta, onCta }: {
  icon: ReactNode;
  title: string;
  body: string;
  cta?: string;
  onCta?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-10 py-16 text-center">
      <div className="grid h-20 w-20 place-items-center rounded-full bg-slate-100 text-slate-400">{icon}</div>
      <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{body}</p>
      {cta && (
        <button
          onClick={onCta}
          className="mt-5 h-11 rounded-xl bg-brand-600 px-6 text-sm font-bold text-white shadow-sm active:scale-95"
        >
          {cta}
        </button>
      )}
    </div>
  );
}

export function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  trailing,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  trailing?: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-700">{label}</span>
      <span className="flex items-center rounded-xl border border-slate-200 bg-white px-3.5 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="h-12 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
        {trailing}
      </span>
    </label>
  );
}

export function PrimaryButton({ children, onClick, className = '', disabled }: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-white shadow-sm transition-all active:scale-[0.98] disabled:bg-slate-300 ${className || 'bg-accent-500 hover:bg-accent-600'}`}
    >
      {children}
    </button>
  );
}
