'use client';

import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { validateNoContactInfo } from '@/lib/sanitize';

interface ContactInfoSanitizerWarningProps {
  title: string;
  description: string;
}

export const ContactInfoSanitizerWarning: React.FC<ContactInfoSanitizerWarningProps> = ({
  title,
  description,
}) => {
  const titleValidation = validateNoContactInfo(title);
  const descValidation = validateNoContactInfo(description);

  const errors = Array.from(new Set([...titleValidation.errors, ...descValidation.errors]));

  if (errors.length === 0) return null;

  return (
    <div className="bg-[#FEF2F2] border border-[#FECACA] p-4 text-xs text-[#991B1B] space-y-2 rounded-sm">
      <div className="flex items-center gap-2 font-bold text-sm">
        <ShieldAlert className="w-4 h-4 text-[#991B1B] flex-shrink-0" />
        <span>Direct Contact Information Detected</span>
      </div>

      <p className="text-[#B91C1C] leading-relaxed">
        Punarwear enforces complete buyer & seller anonymity. Contact exchange is blocked to prevent harassment and fraud:
      </p>

      <ul className="list-disc list-inside space-y-1 font-mono text-[11px]">
        {errors.map((err, idx) => (
          <li key={idx}>{err}</li>
        ))}
      </ul>
      <p className="text-[11px] text-[#991B1B] italic pt-1">
        Please remove phone numbers, handles, or links before submitting.
      </p>
    </div>
  );
};
