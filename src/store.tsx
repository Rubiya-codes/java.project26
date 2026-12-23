import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { PRODUCTS, ORDERS, type CartItem, type Order, type Product } from '@/data';

export type ScreenId =
  | 'onboarding'
  | 'login'
  | 'home'
  | 'listing'
  | 'product'
  | 'cart'
  | 'slot'
  | 'checkout'
  | 'confirmation'
  | 'orders'
  | 'tracking'
  | 'profile'
  | 'admin'
  | 'admin-products'
  | 'admin-slots';

export interface ScheduledSlot {
  date: Date;
  slotId: string;
  slotLabel: string;
  fee: number;
}

interface Store {
  screen: ScreenId;
  go: (s: ScreenId) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
  cart: CartItem[];
  addToCart: (p: Product) => void;
  setQty: (id: string, qty: number) => void;
  cartCount: number;
  cartTotal: number;
  wishlist: string[];
  toggleWish: (id: string) => void;
  activeProduct: Product | null;
  openProduct: (p: Product) => void;
  slot: ScheduledSlot | null;
  setSlot: (s: ScheduledSlot | null) => void;
  lastOrder: Order | null;
  placeOrder: () => void;
  orders: Order[];
  cancelOrder: (id: string) => void;
  role: 'customer' | 'admin';
  setRole: (r: 'customer' | 'admin') => void;
  toast: string | null;
  showToast: (msg: string) => void;
  products: Product[];
  updateProduct: (id: string, patch: Partial<Product>) => void;
  addProduct: (p: Product) => void;
}

const Ctx = createContext<Store | null>(null);

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('store missing');
  return s;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<ScreenId>('onboarding');
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([{ product: PRODUCTS[3], qty: 1 }, { product: PRODUCTS[5], qty: 2 }]);
  const [wishlist, setWishlist] = useState<string[]>(['p7']);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [slot, setSlot] = useState<ScheduledSlot | null>({
    date: new Date(2025, 11, 27),
    slotId: 's3',
    slotLabel: '3 PM – 6 PM',
    fee: 0,
  });
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>(ORDERS);
  const [role, setRole] = useState<'customer' | 'admin'>('customer');
  const [toast, setToast] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);

  const value = useMemo<Store>(() => {
    const cartCount = cart.reduce((a, c) => a + c.qty, 0);
    const cartTotal = cart.reduce((a, c) => a + c.product.price * c.qty, 0);
    return {
      screen,
      go: setScreen,
      dark,
      setDark,
      cart,
      addToCart: (p) => {
        setCart((c) =>
          c.find((i) => i.product.id === p.id)
            ? c.map((i) => (i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i))
            : [...c, { product: p, qty: 1 }]
        );
        setToast('Added to cart');
      },
      setQty: (id, qty) =>
        setCart((c) => (qty === 0 ? c.filter((i) => i.product.id !== id) : c.map((i) => (i.product.id === id ? { ...i, qty } : i)))),
      cartCount,
      cartTotal,
      wishlist,
      toggleWish: (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
      activeProduct,
      openProduct: (p) => {
        setActiveProduct(p);
        setScreen('product');
      },
      slot,
      setSlot,
      lastOrder,
      placeOrder: () => {
        const id = 'DLV-' + Math.floor(85000 + Math.random() * 900);
        const order: Order = {
          id,
          items: cart.map((c) => ({ name: c.product.name, qty: c.qty, image: c.product.image })),
          total: cartTotal + (slot?.fee ?? 0) + 49,
          date: slot ? fmtDate(slot.date) : '—',
          slot: slot?.slotLabel ?? '—',
          status: 'Upcoming',
          placedOn: 'Today',
          step: 1,
        };
        setOrders((o) => [order, ...o]);
        setLastOrder(order);
        setCart([]);
        setScreen('confirmation');
      },
      orders,
      cancelOrder: (id) => setOrders((o) => o.map((x) => (x.id === id ? { ...x, status: 'Cancelled' } : x))),
      role,
      setRole,
      toast,
      showToast: (msg) => {
        setToast(msg);
      },
      products,
      updateProduct: (id, patch) => setProducts((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x))),
      addProduct: (p) => setProducts((prev) => [p, ...prev]),
    };
  }, [screen, dark, cart, wishlist, activeProduct, slot, lastOrder, orders, role, toast, products]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function fmtDate(d: Date) {
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 top-16 z-50 flex justify-center">
      <div className="animate-fade-up rounded-full bg-slate-900/90 px-4 py-2 text-xs font-semibold text-white shadow-float">
        {toast}
      </div>
    </div>
  );
}
