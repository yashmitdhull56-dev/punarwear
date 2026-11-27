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
    <div className="bg-rose-50 border-2 border-rose-300 rounded-xl p-4 text-xs text-rose-900 space-y-2 animate-shake">
      <div className="flex items-center gap-2 font-bold text-rose-800 text-sm">
        <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0" />
        <span>Contact Information Detected (Prohibited)</span>
      </div>

      <p className="text-rose-700 leading-relaxed">
        Punarwear strictly safeguards seller and buyer privacy. Listing submissions with contact details are blocked:
      </p>

      <ul className="list-disc list-inside space-y-1 font-medium">
        {errors.map((err, idx) => (
          <li key={idx}>{err}</li>
        ))}
      </ul>
      <p className="text-[11px] text-rose-600 italic">
        Please remove these details before submitting your listing.
      </p>
    </div>
  );
};

