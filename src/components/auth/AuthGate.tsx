'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, CheckCircle2, ShoppingBag, Store } from 'lucide-react';

interface AuthGateProps {
  children: React.ReactNode;
}

export const AuthGate: React.FC<AuthGateProps> = ({ children }) => {
  const [checking, setChecking] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [wantsToSell, setWantsToSell] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const syncUser = (session: any) => {
      if (session?.user) {
        localStorage.setItem('punarwear_user_email', session.user.email || '');
        const isSellerMeta = session.user.user_metadata?.is_seller;
        if (typeof isSellerMeta === 'boolean') {
          localStorage.setItem('punarwear_is_seller', isSellerMeta ? 'true' : 'false');
        }
        setAuthed(true);
      } else {
        setAuthed(false);
      }
    };

    const init = async () => {
      if (isSupabaseConfigured()) {
        const { data } = await supabase.auth.getSession();
        syncUser(data.session);
        supabase.auth.onAuthStateChange((_event, session) => {
          syncUser(session);
        });
      } else {
        const saved = typeof window !== 'undefined' && localStorage.getItem('punarwear_user_email');
        if (saved) setAuthed(true);
      }
      setChecking(false);
    };
    init();
  }, []);

  const switchMode = (m: 'signin' | 'signup') => {
    setMode(m);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      if (isSupabaseConfigured()) {
        if (mode === 'signin') {
          const { data, error: err } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
          if (err) { setError(err.message); setLoading(false); return; }
          if (data.user) {
            localStorage.setItem('punarwear_user_email', data.user.email || cleanEmail);
            const isSellerMeta = Boolean(data.user.user_metadata?.is_seller);
            localStorage.setItem('punarwear_is_seller', isSellerMeta ? 'true' : 'false');
            setAuthed(true);
          }
        } else {
          const redirectUrl = typeof window !== 'undefined' ? window.location.origin : undefined;
          const { data, error: err } = await supabase.auth.signUp({
            email: cleanEmail,
            password,
            options: {
              emailRedirectTo: redirectUrl,
              data: {
                is_seller: wantsToSell,
              },
            },
          });
          if (err) { setError(err.message); setLoading(false); return; }
          localStorage.setItem('punarwear_is_seller', wantsToSell ? 'true' : 'false');
          if (data.session) {
            localStorage.setItem('punarwear_user_email', data.user!.email || cleanEmail);
            setAuthed(true);
          } else {
            setSuccess('Confirmation link sent to your email. Please open it to activate your account.');
          }
        }
      } else {
        localStorage.setItem('punarwear_user_email', cleanEmail);
        if (mode === 'signup') {
          localStorage.setItem('punarwear_is_seller', wantsToSell ? 'true' : 'false');
        }
        setAuthed(true);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="fixed inset-0 bg-[#1F4D3A] flex items-center justify-center">
        <div className="text-center space-y-3">
          <span className="font-serif-brand text-3xl text-white tracking-tight">Punarwear</span>
          <div className="flex justify-center">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  if (authed) return <>{children}</>;

  return (
    <div className="fixed inset-0 z-[100] flex animate-fade-in overflow-y-auto">
      {/* LEFT — Clean Editorial Brand Panel */}
      <div className="hidden lg:flex lg:w-[52%] relative flex-col justify-between p-14 auth-panel-left overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&auto=format&fit=crop&q=85"
            alt="Punarwear"
            fill
            className="object-cover object-center opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2920] via-[#1F4D3A]/65 to-[#1F4D3A]/85" />
        </div>

        <div className="relative z-10">
          <span className="font-serif-brand text-3xl text-white tracking-tight">Punarwear</span>
        </div>

        <div className="relative z-10 space-y-4 max-w-md">
          <h1 className="font-serif-brand text-5xl xl:text-6xl text-white font-bold tracking-tight leading-[1.05]">
            Wear it again.
          </h1>
          <p className="text-white/70 text-sm font-light leading-relaxed">
            India&apos;s curated resale marketplace for pre-owned fashion.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-[11px] text-white/50 tracking-widest uppercase">
          <span>Daylight Verified</span>
          <span>•</span>
          <span>5-Day Escrow</span>
          <span>•</span>
          <span>Anonymous</span>
        </div>
      </div>

      {/* RIGHT — Clean Auth Form */}
      <div className="flex-1 bg-[#FAF7F2] flex flex-col min-h-full">
        {/* Mobile Header */}
        <div className="lg:hidden bg-[#1F4D3A] px-6 py-5 flex items-baseline justify-between">
          <span className="font-serif-brand text-2xl text-white tracking-tight">Punarwear</span>
          <span className="text-[10px] text-white/60 tracking-[0.2em] uppercase">Wear it again.</span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
          <div className="w-full max-w-sm space-y-6 animate-scale-in">

            <div>
              <h2 className="font-serif-brand text-3xl text-[#222222] leading-tight">
                {mode === 'signin' ? 'Sign In' : 'Create Account'}
              </h2>
              <p className="text-xs text-[#777777] mt-1">
                {mode === 'signin'
                  ? 'Enter your email and password to continue.'
                  : 'Choose your account type to get started.'}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-[#E6E1D8]">
              {(['signin', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => switchMode(m)}
                  className={`flex-1 pb-3 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 ${
                    mode === m
                      ? 'text-[#1F4D3A] border-[#1F4D3A]'
                      : 'text-[#AAAAAA] border-transparent hover:text-[#555555]'
                  }`}
                  style={{ marginBottom: '-1px' }}
                >
                  {m === 'signin' ? 'Sign In' : 'Sign Up'}
                </button>
              ))}
            </div>

            {error && (
              <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs px-4 py-3 rounded-sm">
                {error}
              </div>
            )}
            {success && (
              <div className="bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs px-4 py-3 rounded-sm flex gap-2 items-start">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Seller or Buyer choice on Sign Up */}
              {mode === 'signup' && (
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-2">
                    Do you want to sell clothes?
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setWantsToSell(false)}
                      className={`p-3 border rounded-sm text-left transition-all flex flex-col gap-1.5 ${
                        !wantsToSell
                          ? 'border-[#1F4D3A] bg-white ring-1 ring-[#1F4D3A]'
                          : 'border-[#E0DCD3] bg-white/60 hover:border-[#BBBBBB]'
                      }`}
                    >
                      <ShoppingBag className={`w-4 h-4 ${!wantsToSell ? 'text-[#1F4D3A]' : 'text-[#888888]'}`} />
                      <div>
                        <p className="text-xs font-semibold text-[#222222]">Buy Only</p>
                        <p className="text-[10px] text-[#777777]">Shop curated pieces</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setWantsToSell(true)}
                      className={`p-3 border rounded-sm text-left transition-all flex flex-col gap-1.5 ${
                        wantsToSell
                          ? 'border-[#1F4D3A] bg-white ring-1 ring-[#1F4D3A]'
                          : 'border-[#E0DCD3] bg-white/60 hover:border-[#BBBBBB]'
                      }`}
                    >
                      <Store className={`w-4 h-4 ${wantsToSell ? 'text-[#1F4D3A]' : 'text-[#888888]'}`} />
                      <div>
                        <p className="text-xs font-semibold text-[#222222]">Sell &amp; Buy</p>
                        <p className="text-[10px] text-[#777777]">Open Seller Studio</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-1.5">
                  Email
                </label>
                <div className="flex items-center border border-[#D9D4CB] bg-white rounded-sm input-premium">
                  <Mail className="w-4 h-4 text-[#AAAAAA] ml-3.5 flex-shrink-0" />
                  <input
                    type="email"
                    required
                    autoFocus
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent px-3 py-3 text-sm text-[#222222] placeholder-[#BBBBBB] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-1.5">
                  Password
                </label>
                <div className="flex items-center border border-[#D9D4CB] bg-white rounded-sm input-premium">
                  <Lock className="w-4 h-4 text-[#AAAAAA] ml-3.5 flex-shrink-0" />
                  <input
                    type={showPw ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent px-3 py-3 text-sm text-[#222222] placeholder-[#BBBBBB] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="px-3.5 text-[#AAAAAA] hover:text-[#555555]"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-sm text-xs font-semibold tracking-wider uppercase bg-[#1F4D3A] hover:bg-[#163B2C] text-white transition-colors disabled:opacity-60"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{mode === 'signin' ? 'Sign In' : wantsToSell ? 'Create Seller Account' : 'Create Account'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            <div className="flex items-center justify-center gap-2 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span className="text-[10px] text-[#999999] tracking-widest uppercase">Encrypted · Anonymous</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
