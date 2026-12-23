import { useState } from 'react';
import { Search, Pencil, Trash2, Plus, ImagePlus, X, Check } from 'lucide-react';
import { fmt } from '@/data';
import { useStore } from '@/store';
import { Badge, PrimaryButton } from '@/components/ui';
import { BottomSheet } from '@/components/chrome';
import { AdminBackHeader, AdminTabBar } from '@/screens/Admin';
import type { Product } from '@/data';

function EditSheet({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addProduct, updateProduct, showToast } = useStore();
  const [form, setForm] = useState<Partial<Product>>(
    product ?? { name: '', category: 'electronics', price: 0, stock: 0, description: '' }
  );
  const set = (k: keyof Product, v: string | number) => setForm((f) => ({ ...f, [k]: v }));
  const valid = form.name && (form.price ?? 0) > 0;
  return (
    <BottomSheet title={product ? 'Edit product' : 'Add product'} onClose={onClose}>
      <div className="space-y-4 pb-2">
        <button className="flex h-20 w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 text-xs font-bold text-slate-500">
          <ImagePlus size={18} className="text-brand-500" /> Upload product image
        </button>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-700">Name</span>
          <input
            value={form.name ?? ''}
            onChange={(e) => set('name', e.target.value)}
            placeholder="Product name"
            className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">Category</span>
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm capitalize outline-none focus:border-brand-500"
            >
              {['electronics', 'fashion', 'grocery', 'home', 'books', 'beauty'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">Price (₹)</span>
            <input
              value={form.price || ''}
              onChange={(e) => set('price', Number(e.target.value) || 0)}
              inputMode="numeric"
              placeholder="0"
              className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-700">Stock</span>
          <input
            value={form.stock ?? ''}
            onChange={(e) => set('stock', Number(e.target.value) || 0)}
            inputMode="numeric"
            placeholder="0"
            className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-700">Description</span>
          <textarea
            value={form.description ?? ''}
            onChange={(e) => set('description', e.target.value)}
            rows={3}
            placeholder="Short product description…"
            className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </label>
        <PrimaryButton
          className="bg-brand-600"
          disabled={!valid}
          onClick={() => {
            if (product) updateProduct(product.id, form);
            else
              addProduct({
                ...(form as Product),
                id: 'p' + Date.now(),
                mrp: Math.round((form.price ?? 0) * 1.4),
                rating: 4.2,
                reviews: 0,
                image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400',
                brand: form.brand ?? 'Delivio',
              });
            showToast(product ? 'Product updated' : 'Product added');
            onClose();
          }}
        >
          <Check size={16} /> {product ? 'Save changes' : 'Add product'}
        </PrimaryButton>
      </div>
    </BottomSheet>
  );
}

export default function AdminProductsScreen() {
  const { products, showToast } = useStore();
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);

  const list = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <AdminBackHeader title="Products" />
      <div className="-mt-3 flex-1 rounded-t-3xl bg-slate-50 pb-4">
        <div className="p-4 pb-2">
          <div className="flex h-11 items-center gap-2 rounded-xl bg-white px-3 shadow-card">
            <Search size={16} className="text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products or brands"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
            {q && (
              <button onClick={() => setQ('')} aria-label="Clear">
                <X size={14} className="text-slate-400" />
              </button>
            )}
          </div>
        </div>
        <div className="space-y-2.5 px-4">
          {list.map((p) => (
            <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card">
              <img src={p.image} alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-900">{p.name}</p>
                <p className="text-[10px] text-slate-400">{fmt(p.price)} · {p.brand}</p>
                <Badge tone={p.stock === 0 ? 'red' : p.stock < 6 ? 'orange' : 'green'} className="mt-1">
                  {p.stock === 0 ? 'Out of stock' : p.stock < 6 ? `Low · ${p.stock}` : `In stock · ${p.stock}`}
                </Badge>
              </div>
              <button
                aria-label={'Edit ' + p.name}
                onClick={() => setEditing(p)}
                className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600"
              >
                <Pencil size={15} />
              </button>
              <button
                aria-label={'Delete ' + p.name}
                onClick={() => showToast('Delete is disabled in this demo')}
                className="grid h-9 w-9 place-items-center rounded-xl bg-red-50 text-red-500"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
        <div className="p-4">
          <button
            onClick={() => setAdding(true)}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent-500 text-sm font-bold text-white active:scale-[0.98]"
          >
            <Plus size={17} /> Add Product
          </button>
        </div>
      </div>
      {(editing || adding) && <EditSheet product={editing} onClose={() => { setEditing(null); setAdding(false); }} />}
      <AdminTabBar />
    </div>
  );
}
