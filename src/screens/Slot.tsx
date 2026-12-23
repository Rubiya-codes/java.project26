import { useStore } from '@/store';
import { TopBar, StatusBar } from '@/components/chrome';
import { SlotPickerBody } from '@/screens/SlotPicker';

export default function SlotScreen() {
  const { slot, setSlot, go } = useStore();
  return (
    <div className="relative flex min-h-full flex-col bg-slate-50">
      <div className="bg-gradient-to-b from-brand-600 to-brand-700 pb-6">
        <StatusBar light />
        <div className="flex items-center px-4">
          <TopBar title="Schedule Delivery" transparent />
        </div>
        <div className="px-4">
          <p className="text-[26px] font-extrabold leading-tight text-white">
            Pick your exact
            <br />
            date & time
          </p>
          <p className="mt-1 text-xs text-brand-200">Choose from slots available in the next 14 days.</p>
        </div>
      </div>
      <div className="-mt-4 flex-1 rounded-t-3xl bg-slate-50 pt-2">
        <SlotPickerBody
          slot={slot}
          setSlot={(s) => {
            setSlot(s);
            if (s) go('cart');
          }}
        />
      </div>
    </div>
  );
}
