"use client";

import React from 'react';
import Link from 'next/link';
import { Phone, MessageSquare, Calculator } from 'lucide-react';
import { businessSettings } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

const DEFAULT_WA_MESSAGE = "Hello Viswakarma uPVC & Aluminium, I would like a free site measurement in Rajahmundry.";

export default function StickyMobileCta() {
  return (
    <div
      role="navigation"
      aria-label="Quick contact actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-brand-border px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgba(0,0,0,0.05)]"
    >
      <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
        {/* Call Now */}
        <a
          href={formatTelHref(businessSettings.phone)}
          aria-label={`Call ${businessSettings.phone}`}
          className="flex flex-col items-center justify-center py-2 rounded-lg bg-slate-50 border border-brand-border text-brand-primary active:bg-slate-100 transition-colors"
        >
          <Phone className="w-4 h-4 text-brand-secondary" />
          <span className="text-[11px] font-bold mt-1">Call Now</span>
        </a>

        {/* WhatsApp */}
        <a
          href={formatWhatsAppHref(businessSettings.whatsapp, DEFAULT_WA_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on WhatsApp +91 95056 83584"
          className="flex flex-col items-center justify-center py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 active:bg-emerald-100 transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-emerald-600" />
          <span className="text-[11px] font-bold mt-1">WhatsApp</span>
        </a>

        {/* Get Quote */}
        <Link
          href="/quote"
          aria-label="Open price estimate configurator"
          className="flex flex-col items-center justify-center py-2 rounded-lg bg-brand-primary text-white active:bg-brand-primary-hover transition-colors"
        >
          <Calculator className="w-4 h-4 text-white" />
          <span className="text-[11px] font-bold mt-1">Get Quote</span>
        </Link>
      </div>
    </div>
  );
}
