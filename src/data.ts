export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  stock: number;
  image: string;
  brand: string;
  scheduledOnly?: boolean;
  description?: string;
}

export interface CartItem {
  product: Product;
  qty: number;
}

export interface SlotDef {
  id: string;
  label: string;
  fee: number;
}

export interface Order {
  id: string;
  items: { name: string; qty: number; image: string }[];
  total: number;
  date: string;
  slot: string;
  status: 'Upcoming' | 'Delivered' | 'Cancelled';
  placedOn: string;
  step: number;
}

export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: 'Headphones' },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt' },
  { id: 'grocery', name: 'Grocery', icon: 'Apple' },
  { id: 'home', name: 'Home', icon: 'Lamp' },
  { id: 'books', name: 'Books', icon: 'BookOpen' },
  { id: 'beauty', name: 'Beauty', icon: 'Sparkles' },
];

export const SLOTS: SlotDef[] = [
  { id: 's1', label: '9 AM – 12 PM', fee: 0 },
  { id: 's2', label: '12 PM – 3 PM', fee: 0 },
  { id: 's3', label: '3 PM – 6 PM', fee: 0 },
  { id: 's4', label: '6 PM – 9 PM', fee: 29 },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Noise Cancelling Headphones',
    category: 'electronics',
    price: 2999,
    mrp: 4999,
    rating: 4.6,
    reviews: 2341,
    stock: 12,
    image:
      'https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'SoundCore',
    description:
      'Immersive over-ear headphones with active noise cancellation, 40-hour battery and fast USB-C charging.',
  },
  {
    id: 'p2',
    name: 'Running Shoes Pro',
    category: 'fashion',
    price: 1899,
    mrp: 2999,
    rating: 4.4,
    reviews: 1180,
    stock: 5,
    image:
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'StrideX',
    description:
      'Lightweight running shoes with responsive foam cushioning and breathable knit upper.',
  },
  {
    id: 'p3',
    name: 'Smart Watch Series 8',
    category: 'electronics',
    price: 8999,
    mrp: 12999,
    rating: 4.7,
    reviews: 5210,
    stock: 0,
    image:
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'Pebble',
    description:
      '1.8" AMOLED display, SpO2 and heart-rate tracking, 7-day battery life, IP68 water resistance.',
  },
  {
    id: 'p4',
    name: 'Organic Basmati Rice 5kg',
    category: 'grocery',
    price: 449,
    mrp: 599,
    rating: 4.5,
    reviews: 890,
    stock: 40,
    image:
      'https://images.pexels.com/photos/1393382/pexels-photo-1393382.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'FarmFresh',
    scheduledOnly: true,
    description:
      'Premium aged basmati rice with long, fluffy grains. Sourced directly from organic farms.',
  },
  {
    id: 'p5',
    name: 'Ceramic Mug Set (4 pc)',
    category: 'home',
    price: 799,
    mrp: 1199,
    rating: 4.3,
    reviews: 432,
    stock: 18,
    image:
      'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'ClayNest',
    description:
      'Hand-glazed stoneware mugs, microwave and dishwasher safe, 320 ml each.',
  },
  {
    id: 'p6',
    name: 'The Design of Everyday Things',
    category: 'books',
    price: 349,
    mrp: 499,
    rating: 4.8,
    reviews: 2140,
    stock: 26,
    image:
      'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'InkPress',
    description:
      'The classic bestseller on human-centered design by Don Norman, revised edition.',
  },
  {
    id: 'p7',
    name: 'Vitamin C Face Serum',
    category: 'beauty',
    price: 599,
    mrp: 899,
    rating: 4.5,
    reviews: 1765,
    stock: 3,
    image:
      'https://images.pexels.com/photos/3735648/pexels-photo-3735648.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'GlowUp',
    scheduledOnly: true,
    description:
      '20% Vitamin C serum with hyaluronic acid for bright, even skin. Dermatologically tested.',
  },
  {
    id: 'p8',
    name: 'Wireless Earbuds Air',
    category: 'electronics',
    price: 1499,
    mrp: 2499,
    rating: 4.2,
    reviews: 3102,
    stock: 55,
    image:
      'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'SoundCore',
    description:
      'True wireless earbuds with ENC calling, low-latency gaming mode and 24-hour playtime.',
  },
  {
    id: 'p9',
    name: 'Cotton Oversized T-Shirt',
    category: 'fashion',
    price: 649,
    mrp: 999,
    rating: 4.1,
    reviews: 640,
    stock: 32,
    image:
      'https://images.pexels.com/photos/1489987/pexels-photo-1489987.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'UrbanKnit',
    description:
      '240 GSM heavyweight cotton tee with a relaxed fit and reinforced collar.',
  },
  {
    id: 'p10',
    name: 'Table Lamp Walnut',
    category: 'home',
    price: 1299,
    mrp: 1999,
    rating: 4.6,
    reviews: 210,
    stock: 8,
    image:
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'WoodLight',
    description:
      'Solid walnut base with a linen shade and warm dimmable LED bulb included.',
  },
  {
    id: 'p11',
    name: 'Cold Pressed Olive Oil 1L',
    category: 'grocery',
    price: 749,
    mrp: 949,
    rating: 4.7,
    reviews: 530,
    stock: 21,
    image:
      'https://images.pexels.com/photos/1475957/pexels-photo-1475957.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'FarmFresh',
    description:
      'Extra virgin olive oil, first cold press, ideal for salads and light cooking.',
  },
  {
    id: 'p12',
    name: 'Minimalist Backpack 20L',
    category: 'fashion',
    price: 1099,
    mrp: 1799,
    rating: 4.4,
    reviews: 989,
    stock: 14,
    image:
      'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'UrbanKnit',
    description:
      'Water-resistant commuter backpack with padded 15.6" laptop sleeve and USB pass-through.',
  },
  {
    id: 'p13',
    name: 'Nova X5 Smartphone 128GB',
    category: 'electronics',
    price: 15499,
    mrp: 18999,
    rating: 4.5,
    reviews: 8721,
    stock: 25,
    image:
      'https://images.pexels.com/photos/14979013/pexels-photo-14979013.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'NovaTech',
    description:
      '6.7" 120 Hz AMOLED display, 64 MP triple camera, 5000 mAh battery with 67 W fast charging.',
  },
  {
    id: 'p14',
    name: 'BrewMaster Espresso Machine',
    category: 'home',
    price: 12499,
    mrp: 16999,
    rating: 4.7,
    reviews: 1240,
    stock: 6,
    image:
      'https://images.pexels.com/photos/36573009/pexels-photo-36573009.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'BrewLab',
    description:
      '15-bar pump espresso machine with steam wand, 1.8 L removable tank and cup warmer.',
  },
  {
    id: 'p15',
    name: 'Grip Pro Yoga Mat 6mm',
    category: 'beauty',
    price: 899,
    mrp: 1399,
    rating: 4.6,
    reviews: 2150,
    stock: 48,
    image:
      'https://images.pexels.com/photos/35987/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400',
    brand: 'ZenFlex',
    description:
      'Non-slip TPE yoga mat with alignment lines, 6 mm cushioning and carry strap included.',
  },
  {
    id: 'p16',
    name: 'Cuddle Cloud Teddy Bear 40cm',
    category: 'beauty',
    price: 649,
    mrp: 999,
    rating: 4.8,
    reviews: 764,
    stock: 2,
    image:
      'https://images.pexels.com/photos/35579568/pexels-photo-35579568.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'HugTales',
    scheduledOnly: true,
    description:
      'Ultra-soft huggable teddy bear with embroidered features, safe for all ages, 40 cm tall.',
  },
  {
    id: 'p17',
    name: 'CloudWalk Court Sneakers',
    category: 'fashion',
    price: 2299,
    mrp: 3499,
    rating: 4.3,
    reviews: 1530,
    stock: 0,
    image:
      'https://images.pexels.com/photos/27503497/pexels-photo-27503497.png?auto=compress&cs=tinysrgb&w=400',
    brand: 'StrideX',
    description:
      'Leather court sneakers with memory-foam insole and grippy rubber outsole, unisex fit.',
  },
  {
    id: 'p18',
    name: 'Rosehip Glow Facial Oil',
    category: 'beauty',
    price: 449,
    mrp: 699,
    rating: 4.4,
    reviews: 421,
    stock: 33,
    image:
      'https://images.pexels.com/photos/39281910/pexels-photo-39281910.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'GlowUp',
    description:
      'Cold-pressed rosehip and jojoba facial oil for deep hydration and a natural glow, 30 ml.',
  },
  {
    id: 'p19',
    name: 'Fresh Veggie Box 2kg',
    category: 'grocery',
    price: 299,
    mrp: 399,
    rating: 4.5,
    reviews: 3201,
    stock: 60,
    image:
      'https://images.pexels.com/photos/33622710/pexels-photo-33622710.jpeg?auto=compress&cs=tinysrgb&w=400',
    brand: 'FarmFresh',
    scheduledOnly: true,
    description:
      'Curated seasonal vegetable box — tomato, onion, carrot, beans and more. Harvested to order.',
  },
];

export const ORDERS: Order[] = [
  {
    id: 'DLV-84921',
    items: [
      { name: 'Organic Basmati Rice 5kg', qty: 1, image: PRODUCTS[3].image },
      { name: 'Ceramic Mug Set (4 pc)', qty: 2, image: PRODUCTS[4].image },
    ],
    total: 2047,
    date: 'Sat, 27 Dec',
    slot: '3 PM – 6 PM',
    status: 'Upcoming',
    placedOn: 'Mon, 22 Dec',
    step: 2,
  },
  {
    id: 'DLV-84776',
    items: [{ name: 'Noise Cancelling Headphones', qty: 1, image: PRODUCTS[0].image }],
    total: 2999,
    date: 'Wed, 31 Dec',
    slot: '9 AM – 12 PM',
    status: 'Upcoming',
    placedOn: 'Sun, 21 Dec',
    step: 1,
  },
  {
    id: 'DLV-81230',
    items: [{ name: 'The Design of Everyday Things', qty: 1, image: PRODUCTS[5].image }],
    total: 349,
    date: 'Mon, 15 Dec',
    slot: '12 PM – 3 PM',
    status: 'Delivered',
    placedOn: 'Sat, 13 Dec',
    step: 4,
  },
  {
    id: 'DLV-80911',
    items: [{ name: 'Vitamin C Face Serum', qty: 2, image: PRODUCTS[6].image }],
    total: 1198,
    date: 'Fri, 12 Dec',
    slot: '6 PM – 9 PM',
    status: 'Delivered',
    placedOn: 'Wed, 10 Dec',
    step: 4,
  },
  {
    id: 'DLV-80044',
    items: [{ name: 'Running Shoes Pro', qty: 1, image: PRODUCTS[1].image }],
    total: 1899,
    date: 'Tue, 9 Dec',
    slot: '9 AM – 12 PM',
    status: 'Cancelled',
    placedOn: 'Mon, 8 Dec',
    step: 0,
  },
];

export const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');
export const discountPct = (p: Product) => Math.round(((p.mrp - p.price) / p.mrp) * 100);
