"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, Phone, MessageCircle } from 'lucide-react';
import { businessSettings } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref, cn } from '@/lib/utils';

const DEFAULT_WA_MESSAGE =
  "Hello Viswakarma, I'd like to arrange a site visit for my home in Rajahmundry. Please let me know a convenient time.";

export default function StickyMobileCta() {
  const pathname = usePathname();
  const [inputFocused, setInputFocused] = useState(false);

  // Hide bottom bar while a form control is focused so the mobile keyboard
  // never causes the fixed bar to cover inputs, errors, or the submit button.
  useEffect(() => {
    const isEditable = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    };

    const onFocusIn = (e: FocusEvent) => {
      if (isEditable(e.target)) setInputFocused(true);
    };
    const onFocusOut = () => {
      // Delay briefly so moving focus between Width and Height keeps it tucked away
      setTimeout(() => {
        if (!isEditable(document.activeElement)) {
          setInputFocused(false);
        }
      }, 60);
    };

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const isHome = pathname === '/';
  const isProducts =
    pathname.startsWith('/catalogue') ||
    pathname.startsWith('/upvc') ||
    pathname.startsWith('/aluminium') ||
    pathname.startsWith('/mesh') ||
    pathname.startsWith('/glass-railing') ||
    pathname.startsWith('/elevation-work');

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      className={cn(
        'lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-2px_10px_rgba(11,37,65,0.05)] transition-transform duration-150',
        inputFocused ? 'translate-y-full pointer-events-none' : 'translate-y-0'
      )}
    >
      <div className="grid grid-cols-4 max-w-lg mx-auto">
        {/* Home */}
        <Link
          href="/"
          onClick={handleHomeClick}
          aria-current={isHome ? 'page' : undefined}
          className={cn(
            'relative flex flex-col items-center justify-center gap-1 min-h-[60px] pt-2 pb-1 text-[12px] transition-colors',
            isHome ? 'text-brand-primary font-bold' : 'text-slate-600 font-medium hover:text-brand-primary'
          )}
        >
          {isHome && (
            <span
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-b-full bg-brand-secondary"
            />
          )}
          <Home
            className="w-[22px] h-[22px]"
            fill={isHome ? 'currentColor' : 'none'}
            strokeWidth={isHome ? 2 : 1.75}
            aria-hidden="true"
          />
          <span>Home</span>
        </Link>

        {/* Products */}
        <Link
          href="/catalogue"
          aria-current={isProducts ? 'page' : undefined}
          className={cn(
            'relative flex flex-col items-center justify-center gap-1 min-h-[60px] pt-2 pb-1 text-[12px] transition-colors',
            isProducts ? 'text-brand-primary font-bold' : 'text-slate-600 font-medium hover:text-brand-primary'
          )}
        >
          {isProducts && (
            <span
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-b-full bg-brand-secondary"
            />
          )}
          <LayoutGrid
            className="w-[22px] h-[22px]"
            fill={isProducts ? 'currentColor' : 'none'}
            strokeWidth={isProducts ? 2 : 1.75}
            aria-hidden="true"
          />
          <span>Products</span>
        </Link>

        {/* Call (external action — never marked active) */}
        <a
          href={formatTelHref(businessSettings.phone)}
          aria-label={`Call ${businessSettings.phone}`}
          className="relative flex flex-col items-center justify-center gap-1 min-h-[60px] pt-2 pb-1 text-[12px] font-medium text-slate-600 hover:text-brand-primary transition-colors"
        >
          <Phone className="w-[22px] h-[22px]" strokeWidth={1.75} aria-hidden="true" />
          <span>Call</span>
        </a>

        {/* WhatsApp (external action — never marked active) */}
        <a
          href={formatWhatsAppHref(businessSettings.whatsapp, DEFAULT_WA_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on WhatsApp"
          className="relative flex flex-col items-center justify-center gap-1 min-h-[60px] pt-2 pb-1 text-[12px] font-medium text-slate-600 hover:text-brand-primary transition-colors"
        >
          <MessageCircle className="w-[22px] h-[22px]" strokeWidth={1.75} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
