'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { isAdminEmail } from '@/lib/auth-helpers';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<'checking' | 'allowed' | 'denied'>('checking');

  useEffect(() => {
    const verify = async () => {
      let email = typeof window !== 'undefined' ? localStorage.getItem('punarwear_user_email') : null;
      if (isSupabaseConfigured()) {
        const { data } = await supabase.auth.getSession();
        if (data.session?.user?.email) {
          email = data.session.user.email;
        }
      }
      setStatus(isAdminEmail(email) ? 'allowed' : 'denied');
    };
    verify();
  }, []);

  if (status === 'checking') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#1F4D3A]/30 border-t-[#1F4D3A] rounded-full animate-spin" />
      </div>
    );
  }

  if (status === 'denied') {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center space-y-4">
        <ShieldAlert className="w-10 h-10 text-[#C8553D] mx-auto" />
        <h1 className="font-serif-brand text-2xl text-[#222222]">Access Restricted</h1>
        <p className="text-xs text-[#666666] leading-relaxed">
          Admin operations are restricted to authorized Punarwear administrators.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#1F4D3A] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-sm"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
