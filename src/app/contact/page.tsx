'use client';

import React, { useState } from 'react';
import { Mail, MessageCircle, HelpCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    {
      q: 'How does seller payout work?',
      a: 'Once an order is marked delivered by the courier, a 5-day inspection window begins. If the buyer does not file an unboxing dispute within 5 days, your net payout (price minus commission and shipping if selected) is transferred to your UPI ID or bank account.',
    },
    {
      q: 'Can buyers chat or call sellers directly?',
      a: 'No. Punarwear is 100% anonymous. We eliminate all buyer-seller direct messaging, contact exchange, and off-platform harassment. All communication regarding verification, shipping, and returns is mediated by Punarwear administrators.',
    },
    {
      q: 'Why is an unboxing video mandatory for returns?',
      a: 'An unedited parcel opening video guarantees that any claimed flaw was genuinely present in the received package and not caused after opening, protecting both honest buyers and sellers from fraud.',
    },
    {
      q: 'What are the commission charges?',
      a: 'Punarwear has zero subscription or listing fees. Commission is charged per sale only: ₹5 for items below ₹100, ₹20 for items ₹100-₹500, and ₹50 for items above ₹500.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-forest bg-forest-light px-3.5 py-1.5 rounded-full">
          Help Desk
        </span>
        <h1 className="font-serif-brand text-4xl font-bold text-charcoal">
          Contact & FAQ
        </h1>
        <p className="text-sm text-charcoal-muted leading-relaxed">
          Need assistance with an active order, return dispute, or seller payout? Our Indian operations team is here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Contact Form (7 cols) */}
        <div className="md:col-span-7 bg-white rounded-3xl border border-warm p-6 sm:p-8 space-y-5 shadow-xs">
          <h2 className="font-serif-brand text-2xl font-bold text-charcoal">Send Us a Message</h2>

          {submitted ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs sm:text-sm space-y-2">
              <h3 className="font-bold text-base">Message Received!</h3>
              <p>
                Thank you for contacting Punarwear Support. Our operations executive will respond to {email} within 4 working hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-medium text-charcoal mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block font-medium text-charcoal mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block font-medium text-charcoal mb-1">Topic</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                >
                  <option value="Order Tracking & Logistics">Order Tracking & Logistics</option>
                  <option value="5-Day Return Claim Assistance">5-Day Return Claim Assistance</option>
                  <option value="Seller Payout Settlement">Seller Payout Settlement</option>
                  <option value="Raw Media Review Question">Raw Media Review Question</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-charcoal mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Include your Order ID or Listing ID if applicable..."
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <Button type="submit" variant="primary" size="md" className="w-full">
                <Send className="w-4 h-4 mr-2" />
                <span>Submit Inquiry</span>
              </Button>
            </form>
          )}
        </div>

        {/* Support Direct Contacts (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-[#FAF7F2] rounded-3xl border border-warm p-6 space-y-4">
            <h3 className="font-bold text-base text-charcoal">Direct Inquiries</h3>
            <div className="space-y-3 text-xs text-charcoal-muted">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-forest mt-0.5" />
                <div>
                  <strong className="text-charcoal block">Email Support</strong>
                  <span>support@punarwear.in</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-forest mt-0.5" />
                <div>
                  <strong className="text-charcoal block">Operations Hours</strong>
                  <span>Mon – Sat: 9:00 AM – 8:00 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-warm p-6 space-y-3 text-xs text-charcoal-muted">
            <h4 className="font-bold text-sm text-charcoal">Corporate Office</h4>
            <p className="leading-relaxed">
              Punarwear Technologies Private Limited<br />
              100 Feet Road, Indiranagar<br />
              Bengaluru, Karnataka 560038, India
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="space-y-6 pt-6 border-t border-warm">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-forest" />
          <h2 className="font-serif-brand text-2xl font-bold text-charcoal">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-warm space-y-2">
              <h3 className="font-semibold text-sm text-charcoal">{faq.q}</h3>
              <p className="text-xs text-charcoal-muted leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

