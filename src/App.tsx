import { StoreProvider, useStore, Toast } from '@/store';
import { PhoneFrame } from '@/components/chrome';
import { OnboardingScreen, LoginScreen } from '@/screens/Auth';
import HomeScreen from '@/screens/Home';
import ListingScreen from '@/screens/Listing';
import ProductScreen from '@/screens/Product';
import CartScreen from '@/screens/Cart';
import SlotScreen from '@/screens/Slot';
import CheckoutScreen from '@/screens/Checkout';
import ConfirmationScreen from '@/screens/Confirmation';
import OrdersScreen, { TrackingScreen } from '@/screens/Orders';
import ProfileScreen from '@/screens/Profile';
import AdminScreen from '@/screens/Admin';
import AdminProductsScreen from '@/screens/AdminProducts';
import AdminSlotsScreen from '@/screens/AdminSlots';

function Router() {
  const { screen } = useStore();
  const map: Record<string, React.ReactNode> = {
    onboarding: <OnboardingScreen />,
    login: <LoginScreen />,
    home: <HomeScreen />,
    listing: <ListingScreen />,
    product: <ProductScreen />,
    cart: <CartScreen />,
    slot: <SlotScreen />,
    checkout: <CheckoutScreen />,
    confirmation: <ConfirmationScreen />,
    orders: <OrdersScreen />,
    tracking: <TrackingScreen />,
    profile: <ProfileScreen />,
    admin: <AdminScreen />,
    'admin-products': <AdminProductsScreen />,
    'admin-slots': <AdminSlotsScreen />,
  };
  return <div key={screen} className="animate-fade-in flex h-full flex-col">{map[screen]}</div>;
}

function Shell() {
  return (
    <PhoneFrame>
      <Router />
      <Toast />
    </PhoneFrame>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
