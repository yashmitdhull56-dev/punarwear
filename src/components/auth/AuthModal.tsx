'use client';

import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Mail, Lock, ShieldCheck, ArrowRight, X, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (email: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isValidPassword = password.length >= 6;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isValidEmail) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!isValidPassword) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();

      if (isSupabaseConfigured()) {
        if (mode === 'signin') {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });

          if (error) {
            setErrorMsg(error.message);
            setLoading(false);
            return;
          }

          if (data.user) {
            if (typeof window !== 'undefined') {
              localStorage.setItem('punarwear_user_email', data.user.email || cleanEmail);
            }
            onSuccess?.(data.user.email || cleanEmail);
            onClose();
          }
        } else {
          const { data, error } = await supabase.auth.signUp({
            email: cleanEmail,
            password,
          });

          if (error) {
            setErrorMsg(error.message);
            setLoading(false);
            return;
          }

          if (data.session && data.user) {
            if (typeof window !== 'undefined') {
              localStorage.setItem('punarwear_user_email', data.user.email || cleanEmail);
            }
            onSuccess?.(data.user.email || cleanEmail);
            onClose();
          } else {
            setSuccessMsg('Account created. Please check your email to confirm your address before signing in.');
          }
        }
      } else {
        if (typeof window !== 'undefined') {
          localStorage.setItem('punarwear_user_email', cleanEmail);
        }
        onSuccess?.(cleanEmail);
        onClose();
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-sm max-w-sm w-full p-7 border border-[#E0DCD3] shadow-2xl relative space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-[#888888] hover:text-[#222222] transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Brand Header */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-[#C8553D]">
            Member Access
          </span>
          <h3 className="font-serif-brand text-2xl font-bold text-[#222222]">
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </h3>
          <p className="text-xs text-[#666666] leading-relaxed">
            {mode === 'signin'
              ? 'Access your wardrobe, orders, and seller studio.'
              : 'Join Punarwear to buy and sell curated pre-owned fashion.'}
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 border border-[#E0DCD3] rounded-sm p-0.5 bg-[#FAF7F2]">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`py-2 text-[11px] font-semibold uppercase tracking-wider rounded-sm transition-all ${
              mode === 'signin'
                ? 'bg-white text-[#1F4D3A] shadow-xs'
                : 'text-[#777777] hover:text-[#222222]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`py-2 text-[11px] font-semibold uppercase tracking-wider rounded-sm transition-all ${
              mode === 'signup'
                ? 'bg-white text-[#1F4D3A] shadow-xs'
                : 'text-[#777777] hover:text-[#222222]'
            }`}
          >
            Sign Up
          </button>
        </div>

        {errorMsg && (
          <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs p-3 rounded-sm leading-relaxed">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs p-3 rounded-sm leading-relaxed flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-1.5">
              Email Address
            </label>
            <div className="flex items-center border border-[#D9D4CB] bg-[#FAF7F2] focus-within:border-[#1F4D3A] focus-within:bg-white rounded-sm transition-colors">
              <Mail className="w-4 h-4 text-[#888888] ml-3 flex-shrink-0" />
              <input
                type="email"
                required
                autoFocus
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-3 py-2.5 text-sm text-[#222222] placeholder-[#AAAAAA] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-1.5">
              Password
            </label>
            <div className="flex items-center border border-[#D9D4CB] bg-[#FAF7F2] focus-within:border-[#1F4D3A] focus-within:bg-white rounded-sm transition-colors">
              <Lock className="w-4 h-4 text-[#888888] ml-3 flex-shrink-0" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent px-3 py-2.5 text-sm text-[#222222] placeholder-[#AAAAAA] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-3 text-[#888888] hover:text-[#222222]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            className="w-full"
            disabled={!isValidEmail || !isValidPassword || loading}
            isLoading={loading}
          >
            <span>{mode === 'signin' ? 'Sign In' : 'Create Account'}</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </Button>
        </form>

        <div className="pt-2 border-t border-[#EAE6DF] flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider text-[#888888]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>Anonymous Resale • Encrypted Auth</span>
        </div>
      </div>
    </div>
  );
};
