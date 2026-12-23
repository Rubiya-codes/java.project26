import { useState } from 'react';
import {
  ShoppingBag,
  CalendarClock,
  MapPin,
  ChevronLeft,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '@/store';
import { PrimaryButton, Input } from '@/components/ui';
import { StatusBar } from '@/components/chrome';

function Logo({ size = 44 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-float" style={{ width: size, height: size }}>
        <ShoppingBag size={size * 0.5} />
      </span>
      <span className="text-2xl font-extrabold tracking-tight text-slate-900">Delivio</span>
    </div>
  );
}

const SLIDES = [
  {
    icon: ShoppingBag,
    tint: 'bg-brand-50 text-brand-600',
    title: 'Browse everything',
    body: 'Thousands of products across electronics, fashion, grocery and more — all in one app.',
  },
  {
    icon: CalendarClock,
    tint: 'bg-accent-50 text-accent-500',
    title: 'Pick your delivery slot',
    body: 'Choose the exact date and time window you want your order delivered. No more waiting all day.',
  },
  {
    icon: MapPin,
    tint: 'bg-emerald-50 text-emerald-600',
    title: 'Track it live',
    body: 'Follow your delivery partner on the map and get a precise arrival time for every order.',
  },
];

export function OnboardingScreen() {
  const { go } = useStore();
  const [i, setI] = useState(0);
  const slide = SLIDES[i];
  const Icon = slide.icon;
  return (
    <div className="relative flex min-h-full flex-col bg-white">
      <StatusBar />
      <div className="flex justify-end px-4 pt-1">
        <button onClick={() => go('login')} className="rounded-full px-4 py-2 text-xs font-bold text-slate-500">
          Skip
        </button>
      </div>
      <div className="flex flex-1 flex-col items-center px-8 pt-8">
        <div key={i} className="flex w-full animate-fade-up flex-col items-center">
          <div className="relative grid h-64 w-full place-items-center overflow-hidden rounded-3xl bg-gradient-to-b from-brand-50 to-slate-50">
            <div className="absolute h-40 w-40 rounded-full bg-brand-100/60 blur-2xl" />
            <div className={`grid h-28 w-28 place-items-center rounded-3xl ${slide.tint} shadow-float`}>
              <Icon size={52} strokeWidth={1.6} />
            </div>
            <div className="absolute bottom-6 flex gap-1.5">
              {[0, 1, 2].map((d) => (
                <span key={d} className={`h-1.5 rounded-full transition-all ${d === i ? 'w-6 bg-brand-600' : 'w-1.5 bg-slate-300'}`} />
              ))}
            </div>
          </div>
          <h1 className="mt-8 text-center text-[26px] font-extrabold leading-tight text-slate-900">{slide.title}</h1>
          <p className="mt-3 text-center text-sm leading-relaxed text-slate-500">{slide.body}</p>
        </div>
      </div>
      <div className="px-6 pb-8">
        <p className="mb-6 text-center text-base font-semibold text-brand-600">Shop now. Receive on your time.</p>
        <div className="flex gap-3">
          {i > 0 && (
            <button
              onClick={() => setI(i - 1)}
              aria-label="Previous slide"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-600"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          <PrimaryButton className="bg-brand-600" onClick={() => (i < 2 ? setI(i + 1) : go('login'))}>
            {i < 2 ? 'Next' : 'Get Started'}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export function LoginScreen() {
  const { go, role, setRole, showToast } = useStore();
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState<'password' | 'otp'>('password');

  return (
    <div className="flex min-h-full flex-col bg-white">
      <StatusBar />
      <div className="flex-1 px-6 pt-8">
        <Logo />
        <h1 className="mt-8 text-[26px] font-extrabold leading-tight text-slate-900">
          Welcome back
        </h1>
        <p className="mt-1 text-sm text-slate-500">Sign in to continue shopping.</p>

        <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          {(['customer', 'admin'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`h-10 rounded-lg text-xs font-bold capitalize transition-all ${
                role === r ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500'
              }`}
            >
              {r === 'admin' && <ShieldCheck size={12} className="mr-1 inline" />}
              {r} login
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {mode === 'password' ? (
            <>
              <Input label="Email" type="email" placeholder="you@example.com" />
              <div>
                <Input
                  label="Password"
                  type={show ? 'text' : 'password'}
                  placeholder="••••••••"
                  trailing={
                    <button onClick={() => setShow(!show)} aria-label="Toggle password visibility" className="p-1 text-slate-400">
                      {show ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                />
                <div className="mt-2 flex justify-end">
                  <button onClick={() => showToast('Reset link sent to your email')} className="text-xs font-bold text-brand-600">
                    Forgot password?
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Input label="Phone number" type="tel" placeholder="+91 98765 43210" />
              <div>
                <Input label="OTP" type="numeric" placeholder="4-digit code" trailing={<span className="text-xs font-bold text-brand-600">Resend in 0:24</span>} />
              </div>
            </>
          )}
        </div>

        <button
          onClick={() => go(role === 'admin' ? 'admin' : 'home')}
          className="mt-6 h-12 w-full rounded-xl bg-brand-600 text-sm font-bold text-white shadow-sm active:scale-[0.98]"
        >
          {mode === 'password' ? 'Sign in' : 'Verify & continue'}
        </button>

        <button
          onClick={() => setMode(mode === 'password' ? 'otp' : 'password')}
          className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-700"
        >
          {mode === 'password' ? (
            <>
              <Smartphone size={16} className="text-brand-600" /> Continue with OTP
            </>
          ) : (
            <>
              <Lock size={16} className="text-brand-600" /> Use password instead
            </>
          )}
        </button>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-slate-200" />
          <span className="text-[11px] font-semibold text-slate-400">or continue with</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {['Google', 'Apple', 'Email'].map((p) => (
            <button
              key={p}
              onClick={() => go(role === 'admin' ? 'admin' : 'home')}
              className="flex h-11 items-center justify-center rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:border-brand-300"
            >
              {p === 'Google' ? (
                <span className="text-base font-extrabold text-[#4285F4]">G</span>
              ) : p === 'Apple' ? (
                <span className="text-base">&#63743;</span>
              ) : (
                <Mail size={16} className="text-slate-500" />
              )}
            </button>
          ))}
        </div>
      </div>
      <p className="px-6 pb-8 pt-4 text-center text-xs text-slate-500">
        New to Delivio?{' '}
        <button onClick={() => go(role === 'admin' ? 'admin' : 'home')} className="font-bold text-brand-600">
          Create an account
        </button>
      </p>
    </div>
  );
}

export { Logo };
