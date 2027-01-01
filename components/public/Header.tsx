"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, Menu, X, MapPin, ChevronDown } from 'lucide-react';
import { businessSettings } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref, cn } from '@/lib/utils';
import BrandLogo from '@/components/public/BrandLogo';

const DEFAULT_WA_MESSAGE =
  "Hello Viswakarma, I'd like to arrange a site visit for my home in Rajahmundry. Please let me know a convenient time.";

const DISPLAY_PHONE = businessSettings.phone.replace(/^\+91\s*/, '');

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<'products' | 'designs' | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  // Track scroll position on desktop homepage to switch header from transparent to solid white
  useEffect(() => {
    if (!isHome) return;

    const updateScrollState = () => {
      const heroEl = document.getElementById('hero-section');
      const productsEl = document.getElementById('products');
      const designsEl = document.getElementById('designs');
      const headerHeight = 84;

      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setIsScrolled(rect.bottom <= headerHeight + 24);
      } else {
        setIsScrolled(window.scrollY > 40);
      }

      if (designsEl && designsEl.getBoundingClientRect().top <= 180) {
        setActiveHomeSection('designs');
      } else if (productsEl && productsEl.getBoundingClientRect().top <= 240) {
        setActiveHomeSection('products');
      } else {
        setActiveHomeSection(null);
      }
    };

    const rafId = requestAnimationFrame(updateScrollState);
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [isHome]);

  // Close mobile drawer on Escape and return focus to toggle button
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
    toggleBtnRef.current?.focus();
  };

  const transparentDesktop = isHome && !isScrolled;

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const drawerLinks = [
    { name: 'Home', href: '/' },
    { name: 'Product Catalogue', href: '/catalogue' },
    { name: 'Price Estimator', href: '/quote' },
    { name: 'Design Ideas & Systems', href: '/projects' },
    { name: 'About Us', href: '/about' },
    {
      name: 'uPVC Systems',
      submenu: [
        { name: 'uPVC Overview', href: '/upvc' },
        { name: 'uPVC Windows', href: '/upvc/windows' },
        { name: 'uPVC Doors', href: '/upvc/doors' },
        { name: 'uPVC Configurator', href: '/upvc/configurator' },
      ],
    },
    {
      name: 'Aluminium Systems',
      submenu: [
        { name: 'Aluminium Overview', href: '/aluminium' },
        { name: 'Aluminium Windows', href: '/aluminium/windows' },
        { name: 'Aluminium Doors', href: '/aluminium/doors' },
        { name: 'Aluminium Configurator', href: '/aluminium/configurator' },
      ],
    },
    { name: 'Mosquito Mesh', href: '/mesh/mosquito-mesh' },
    {
      name: 'Glass & Facade',
      submenu: [
        { name: 'Glass Railing', href: '/glass-railing' },
        { name: 'Elevation Glass', href: '/elevation-work' },
      ],
    },
    { name: 'Service Areas', href: '/service-areas' },
    { name: 'FAQs', href: '/faq' },
    { name: 'Contact Workshop', href: '/contact' },
  ];

  const subpageNav = [
    { name: 'Products', href: '/catalogue' },
    { name: 'Design ideas', href: '/projects' },
    { name: 'About us', href: '/about' },
    {
      name: 'Systems',
      submenu: [
        { name: 'uPVC Windows & Doors', href: '/upvc' },
        { name: 'Aluminium Windows & Doors', href: '/aluminium' },
        { name: 'Mosquito Mesh', href: '/mesh/mosquito-mesh' },
        { name: 'Glass Railing', href: '/glass-railing' },
        { name: 'Elevation Glass', href: '/elevation-work' },
      ],
    },
    { name: 'Estimator', href: '/quote' },
  ];

  return (
    <header
      className={cn(
        'z-50 transition-colors duration-200',
        isHome
          ? 'relative lg:fixed lg:top-0 lg:left-0 lg:right-0'
          : 'sticky top-0 bg-white border-b border-brand-border',
        isHome &&
          (transparentDesktop
            ? 'bg-brand-masthead lg:bg-transparent'
            : 'bg-brand-masthead lg:bg-white lg:border-b lg:border-slate-200 lg:shadow-[0_1px_0_rgba(11,37,65,0.06)]')
      )}
    >
      {/* Mobile Masthead (< 1024px) */}
      <div className="lg:hidden px-4 pt-3 pb-2.5">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            aria-label="Viswakarma uPVC & Aluminium home"
            className="inline-flex items-center min-h-[44px]"
          >
            <BrandLogo variant="navy" size="sm" />
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-brand-primary hover:bg-brand-primary/5 active:bg-brand-primary/10 transition-colors cursor-pointer"
          >
            {isOpen ? (
              <X className="w-6 h-6" strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={2.2} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Location line (shown on homepage masthead; subtle everywhere on mobile) */}
        <div className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-brand-primary">
          <MapPin className="w-3.5 h-3.5 text-brand-primary/80 shrink-0" aria-hidden="true" />
          <span>Rajahmundry &middot; Since 1996</span>
        </div>

        {/* Subtle inset bronze hairline */}
        <div
          aria-hidden="true"
          className="mt-2.5 h-px w-full bg-brand-secondary/75"
        />
      </div>

      {/* Desktop Header (>= 1024px) */}
      <div className="hidden lg:block w-full max-w-[1440px] mx-auto px-[5%]">
        <div
          className={cn(
            'flex items-center justify-between gap-6 transition-[height] duration-200',
            transparentDesktop ? 'h-[86px]' : 'h-[78px]'
          )}
        >
          {/* Left: Logo */}
          <Link
            href="/"
            aria-label="Viswakarma uPVC & Aluminium home"
            className="inline-flex items-center shrink-0"
          >
            <BrandLogo
              variant={transparentDesktop ? 'ivory' : 'navy'}
              size="md"
            />
          </Link>

          {/* Center: Navigation */}
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-8 xl:gap-11"
          >
            {isHome ? (
              <>
                <a
                  href="#products"
                  aria-current={activeHomeSection === 'products' ? 'location' : undefined}
                  className={cn(
                    'relative py-2 text-[15px] font-medium transition-colors duration-200 whitespace-nowrap',
                    transparentDesktop
                      ? 'text-brand-ivory hover:text-brand-hero-gold'
                      : 'text-brand-primary hover:text-brand-bronze',
                    activeHomeSection === 'products' && !transparentDesktop && 'font-bold'
                  )}
                >
                  Products
                  {activeHomeSection === 'products' && !transparentDesktop && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-brand-secondary"
                    />
                  )}
                </a>
                <a
                  href="#designs"
                  aria-current={activeHomeSection === 'designs' ? 'location' : undefined}
                  className={cn(
                    'relative py-2 text-[15px] font-medium transition-colors duration-200 whitespace-nowrap',
                    transparentDesktop
                      ? 'text-brand-ivory hover:text-brand-hero-gold'
                      : 'text-brand-primary hover:text-brand-bronze',
                    activeHomeSection === 'designs' && !transparentDesktop && 'font-bold'
                  )}
                >
                  Design ideas
                  {activeHomeSection === 'designs' && !transparentDesktop && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-brand-secondary"
                    />
                  )}
                </a>
                <Link
                  href="/about"
                  className={cn(
                    'relative py-2 text-[15px] font-medium transition-colors duration-200 whitespace-nowrap',
                    transparentDesktop
                      ? 'text-brand-ivory hover:text-brand-hero-gold'
                      : 'text-brand-primary hover:text-brand-bronze'
                  )}
                >
                  About us
                </Link>
              </>
            ) : (
              subpageNav.map((item) =>
                item.submenu ? (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={activeDropdown === item.name}
                      aria-haspopup="true"
                      onClick={() =>
                        setActiveDropdown((prev) =>
                          prev === item.name ? null : item.name
                        )
                      }
                      className="inline-flex items-center gap-1 py-2 text-[15px] font-medium text-brand-primary hover:text-brand-bronze transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {item.name}
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    {activeDropdown === item.name && (
                      <div className="absolute top-full left-0 w-56 bg-white border border-brand-border rounded-xl shadow-lg py-2 z-50">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setActiveDropdown(null)}
                            className={cn(
                              'block px-4 py-2 text-sm transition-colors hover:bg-brand-light',
                              isRouteActive(sub.href)
                                ? 'text-brand-primary font-bold bg-brand-light'
                                : 'text-brand-muted font-medium'
                            )}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isRouteActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'relative py-2 text-[15px] transition-colors whitespace-nowrap',
                      isRouteActive(item.href)
                        ? 'text-brand-primary font-bold'
                        : 'text-brand-primary/85 font-medium hover:text-brand-bronze'
                    )}
                  >
                    {item.name}
                    {isRouteActive(item.href) && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-brand-secondary"
                      />
                    )}
                  </Link>
                )
              )
            )}
          </nav>

          {/* Right: Phone & WhatsApp */}
          <div className="flex items-center gap-6 shrink-0">
            <a
              href={formatTelHref(businessSettings.phone)}
              aria-label={`Call ${businessSettings.phone}`}
              className={cn(
                'inline-flex items-center gap-2 text-[15px] font-medium transition-colors whitespace-nowrap min-h-[44px]',
                transparentDesktop
                  ? 'text-brand-ivory hover:text-brand-hero-gold'
                  : 'text-brand-primary hover:text-brand-bronze'
              )}
            >
              <Phone className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>{DISPLAY_PHONE}</span>
            </a>

            <a
              href={formatWhatsAppHref(businessSettings.whatsapp, DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className={cn(
                'inline-flex items-center gap-2 text-[15px] font-medium transition-colors whitespace-nowrap min-h-[44px]',
                transparentDesktop
                  ? 'text-brand-ivory hover:text-brand-hero-gold'
                  : 'text-brand-primary hover:text-brand-bronze'
              )}
            >
              <MessageCircle
                className="w-[18px] h-[18px] shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Inset hairline under transparent desktop hero header */}
        {transparentDesktop && (
          <div
            aria-hidden="true"
            className="h-px w-full bg-white/40"
          />
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="lg:hidden fixed inset-0 z-[60] bg-white flex flex-col"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-brand-masthead border-b border-brand-secondary/50">
            <Link
              href="/"
              onClick={closeMenu}
              className="inline-flex items-center min-h-[44px]"
            >
              <BrandLogo variant="navy" size="sm" />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-brand-primary hover:bg-brand-primary/10 cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile menu links"
            className="flex-1 overflow-y-auto px-4 py-5 space-y-2"
          >
            {drawerLinks.map((item) =>
              item.submenu ? (
                <div key={item.name} className="pt-3 space-y-1">
                  <span className="block px-3 text-[11px] font-bold uppercase tracking-wider text-brand-bronze">
                    {item.name}
                  </span>
                  <div className="pl-2 space-y-0.5">
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={closeMenu}
                        className={cn(
                          'flex items-center min-h-[44px] px-3 rounded-lg text-[15px] font-medium transition-colors',
                          isRouteActive(sub.href)
                            ? 'bg-brand-light text-brand-primary font-bold'
                            : 'text-brand-primary/85 hover:bg-brand-light'
                        )}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={cn(
                    'flex items-center min-h-[44px] px-3 rounded-lg text-base font-bold transition-colors',
                    isRouteActive(item.href)
                      ? 'bg-brand-light text-brand-primary'
                      : 'text-brand-primary/90 hover:bg-brand-light'
                  )}
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          <div className="px-4 py-4 border-t border-brand-border bg-white space-y-2.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <a
              href={formatTelHref(businessSettings.phone)}
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 min-h-[48px] rounded-xl border border-brand-border bg-white text-brand-primary font-bold text-sm"
            >
              <Phone className="w-4 h-4 text-brand-bronze" aria-hidden="true" />
              Call {businessSettings.phone}
            </a>
            <a
              href={formatWhatsAppHref(businessSettings.whatsapp, DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-brand-primary text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp for Site Visit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
