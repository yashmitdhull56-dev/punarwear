'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface AuthGateProps {
  children: React.ReactNode;
}

export const AuthGate: React.FC<AuthGateProps> = ({ children }) => {
  const [checking, setChecking] = useState(true);
  const [authed, setAuthed]     = useState(false);
  const [mode, setMode]         = useState<'signin' | 'signup'>('signin');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  // Check existing session
  useEffect(() => {
    const init = async () => {
      if (isSupabaseConfigured()) {
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          setAuthed(true);
        }
        supabase.auth.onAuthStateChange((_event, session) => {
          setAuthed(!!session);
        });
      } else {
        // Dev mode: check localStorage fallback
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
    setEmail('');
    setPassword('');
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
            localStorage.setItem('punarwear_user_email', data.user.email!);
            setAuthed(true);
          }
        } else {
          const { data, error: err } = await supabase.auth.signUp({ email: cleanEmail, password });
          if (err) { setError(err.message); setLoading(false); return; }
          if (data.session) {
            localStorage.setItem('punarwear_user_email', data.user!.email!);
            setAuthed(true);
          } else {
            setSuccess('Account created! Check your email to confirm, then sign in.');
          }
        }
      } else {
        // Dev fallback
        localStorage.setItem('punarwear_user_email', cleanEmail);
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
          <span className="font-serif-brand text-3xl text-white/90 tracking-tight">Punarwear</span>
          <div className="flex justify-center">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  if (authed) return <>{children}</>;

  return (
    <div className="fixed inset-0 z-[100] flex animate-fade-in">
      {/* LEFT — Brand panel */}
      <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 auth-panel-left overflow-hidden">
        {/* Background fashion image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&auto=format&fit=crop&q=85"
            alt="Punarwear — curated pre-owned fashion"
            fill
            className="object-cover object-center opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1F4D3A]/95 via-[#1F4D3A]/70 to-transparent" />
        </div>

        {/* Content on top */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm px-3.5 py-1.5 rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8553D]" />
            <span className="text-[10px] text-white/80 tracking-[0.25em] uppercase font-medium">India's Verified Resale Platform</span>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <div>
            <h1 className="font-serif-brand text-5xl xl:text-6xl text-white font-bold tracking-tight leading-[1.08]">
              Wear it again.
            </h1>
            <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-sm font-light">
              Curated pre-owned Indian fashion with daylight video verification, 5-day buyer escrow, and zero seller anonymity compromise.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 max-w-sm">
            {[
              { n: '01', t: 'Daylight Video Standard', d: '4 raw photos + 1 natural-light drape video per listing.' },
              { n: '02', t: '5-Day Buyer Escrow', d: 'Payment held in platform escrow until after verified delivery.' },
              { n: '03', t: 'Zero Commission Listing', d: 'List free. We only take a small fee on successful sales.' },
            ].map((item) => (
              <div key={item.n} className="flex items-start gap-3">
                <span className="font-mono text-xs text-white/30 mt-0.5 w-5 flex-shrink-0">{item.n}</span>
                <div>
                  <p className="text-xs text-white/90 font-semibold">{item.t}</p>
                  <p className="text-[11px] text-white/50 font-light leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-white/40" />
          <span className="text-[11px] text-white/40 tracking-widest uppercase font-light">Encrypted · Anonymous · Escrow Protected</span>
        </div>
      </div>

      {/* RIGHT — Auth panel */}
      <div className="flex-1 bg-[#FAF7F2] flex flex-col">
        {/* Mobile brand header */}
        <div className="lg:hidden bg-[#1F4D3A] px-6 py-5">
          <span className="font-serif-brand text-2xl text-white tracking-tight">Punarwear</span>
          <p className="text-[10px] text-white/50 tracking-[0.2em] uppercase mt-0.5">Wear it again.</p>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
          <div className="w-full max-w-sm space-y-7 animate-scale-in">

            {/* Header */}
            <div>
              <span className="text-[10px] tracking-[0.25em] font-semibold uppercase text-[#C8553D]">Member Access</span>
              <h2 className="font-serif-brand text-3xl text-[#222222] mt-1 leading-tight">
                {mode === 'signin' ? 'Welcome back.' : 'Join Punarwear.'}
              </h2>
              <p className="text-xs text-[#888888] mt-1 font-light leading-relaxed">
                {mode === 'signin'
                  ? 'Sign in to browse, buy, and manage your wardrobe.'
                  : 'Create your account to start buying and selling pre-owned fashion.'}
              </p>
            </div>

            {/* Mode toggle */}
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
                  {m === 'signin' ? 'Sign In' : 'Create Account'}
                </button>
              ))}
            </div>

            {/* Error / Success */}
            {error && (
              <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs px-4 py-3 rounded-sm leading-relaxed">
                {error}
              </div>
            )}
            {success && (
              <div className="bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs px-4 py-3 rounded-sm leading-relaxed flex gap-2 items-start">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-1.5">
                  Email Address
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
                    placeholder={mode === 'signup' ? 'Create a password (min 6 chars)' : 'Your password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent px-3 py-3 text-sm text-[#222222] placeholder-[#BBBBBB] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="px-3.5 text-[#AAAAAA] hover:text-[#555555] transition-colors"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-sm text-sm font-semibold tracking-wider uppercase transition-all ${
                  loading
                    ? 'bg-[#1F4D3A]/60 text-white cursor-not-allowed'
                    : 'bg-[#1F4D3A] hover:bg-[#163B2C] text-white active:scale-[0.99]'
                }`}
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{mode === 'signin' ? 'Sign In' : 'Create Account'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Footer trust */}
            <div className="flex items-center justify-center gap-2 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[10px] text-[#AAAAAA] tracking-widest uppercase">Secure · Anonymous · No spam</span>
            </div>
          </div>
        </div>

        {/* Bottom brand note */}
        <div className="border-t border-[#E6E1D8] px-6 py-4 text-center">
          <p className="text-[10px] text-[#AAAAAA] font-light">
            By continuing you agree to our{' '}
            <span className="underline cursor-pointer hover:text-[#555555] transition-colors">Terms</span>
            {' '}and{' '}
            <span className="underline cursor-pointer hover:text-[#555555] transition-colors">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  );
};
