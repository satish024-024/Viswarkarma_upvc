"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Award,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import MobileHero from '@/components/public/MobileHero';
import {
  businessSettings,
  serviceVerticals,
  testimonialsList,
} from '@/lib/data/business';
import { catalogueItems } from '@/lib/catalogue';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

const DEFAULT_WA_MESSAGE =
  'Hello Viswakarma uPVC & Aluminium, I would like a free site measurement and quote in Rajahmundry.';

const PREVIEW_ITEMS = catalogueItems.slice(0, 8);

export default function Homepage() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Desktop-only scroll scrub: scrolling down plays the door-opening video.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    let raf = 0;
    let target = 0;
    let progress = 0;
    let requested = -1;
    let last = 0;

    const tick = (now: number) => {
      if (mq.matches) {
        const video = videoRef.current;
        const dt = last ? Math.min(now - last, 64) : 16;
        last = now;
        progress += (target - progress) * (1 - Math.exp(-dt / 58));
        if (Math.abs(target - progress) < 0.0005) progress = target;
        if (video && video.duration) {
          const ease = progress * progress * (3 - 2 * progress);
          video.style.transform = `scale(${1 + 0.12 * ease})`;
          if (!video.seeking && video.readyState) {
            const end = Math.max(0, Math.round(video.duration * 24) - 1);
            const frame = Math.round(progress * end);
            if (requested !== frame) {
              requested = frame;
              video.currentTime = frame === 0 ? 0 : (frame + 0.25) / 24;
            }
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!mq.matches) return;
      const hero = heroRef.current;
      const video = videoRef.current;
      if (!hero || !video || !video.duration) return;
      const total = hero.offsetHeight - window.innerHeight;
      target = Math.min(1, Math.max(0, window.scrollY / total));
    };

    onScroll();
    raf = requestAnimationFrame(tick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="w-full space-y-14 sm:space-y-20 pb-24 lg:pb-20">
      {/* 1A. MOBILE HERO (<768px): dedicated portrait full-screen hero */}
      <MobileHero />

      {/* 1B. DESKTOP HERO (>=768px): unchanged */}
      <section ref={heroRef} className="relative hidden md:block h-[220vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <video
            ref={videoRef}
            poster="/door/wide.jpg"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="Sliding door opening"
            className="absolute inset-0 h-full w-full object-cover origin-[48%_45%] md:origin-[64%_45%]"
          >
            <source src="/door/wide.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/55 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-brand-accent text-brand-accent-text">
                <Award className="w-3.5 h-3.5" /> 25+ Years (Since 1996) Fabrication in Bommuru
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-primary leading-tight">
                uPVC &amp; Aluminium{' '}
                <span className="text-brand-secondary font-medium">
                  Windows and Doors
                </span>{' '}
                in Rajahmundry
              </h1>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-xl">
                We custom-fabricate window and door systems at our Bommuru workshop and install them across Rajahmundry. Free site measurement, written quotation, WhatsApp quote in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/quote" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full font-bold flex items-center justify-center gap-2"
                  >
                    Configure Price Estimate <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <a
                  href={formatTelHref(businessSettings.phone)}
                  className="w-full sm:w-auto"
                >
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full font-bold flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-brand-secondary" /> Call{' '}
                    {businessSettings.phone}
                  </Button>
                </a>
                <a
                  href={formatWhatsAppHref(
                    businessSettings.whatsapp,
                    DEFAULT_WA_MESSAGE
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-lg transition-all duration-300 shadow-xs"
                >
                  <MessageSquare className="w-4.5 h-4.5" /> WhatsApp
                </a>
              </div>
              <p className="text-xs font-semibold text-brand-muted">
                Scroll — the slide opens ↓
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATALOGUE PREVIEW (replaces heavy category theory blocks) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">
              SHOP BY CATEGORY
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-primary">
              Popular Windows, Doors &amp; Systems
            </h2>
          </div>
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary hover:text-brand-secondary transition-colors whitespace-nowrap"
          >
            View All {catalogueItems.length} Items <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {PREVIEW_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/catalogue/${item.id}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-brand-border bg-white shadow-xs hover:shadow-md transition-shadow"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden border-b border-brand-border ${
                  item.imageFit === 'contain' ? 'bg-white' : 'bg-slate-100'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`${item.title} — example photo`}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                    item.imageFit === 'contain'
                      ? 'object-contain p-2 sm:p-3'
                      : 'object-cover'
                  }`}
                />
                <span className="absolute bottom-1.5 right-1.5 rounded bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700 border border-brand-border">
                  Example Photo
                </span>
              </div>
              <div className="p-2.5 sm:p-3.5 flex flex-col flex-1 justify-between gap-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-brand-secondary block">
                    {item.category}
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-brand-primary group-hover:text-brand-secondary transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="block text-xs sm:text-sm font-extrabold text-brand-primary">
                    {item.shortPrice}
                  </span>
                  <span className="flex items-start gap-1 text-[10px] text-emerald-700 font-medium leading-tight">
                    <ShieldCheck className="w-3 h-3 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Since 1996 · Free measurement</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <p className="text-[11px] text-brand-muted text-center sm:text-left">
            *Estimate prices only for standard sizes. Final written quote after free site measurement. Example photos shown.
          </p>
          <Link href="/catalogue" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="w-full sm:w-auto min-h-[48px] font-bold flex items-center justify-center gap-2"
            >
              Open Full Catalogue ({catalogueItems.length})
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* 3. SINCE-1996 TRUST STRIP & STATS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-primary text-white rounded-2xl border border-brand-primary-hover overflow-hidden shadow-md">
          <div className="border-b border-white/10 px-6 sm:px-10 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-semibold tracking-wide text-brand-accent flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-secondary" />
              Trusted Local Workshop &middot; Serving Rajahmundry Since 1996
            </span>
            <span className="text-slate-300">
              Bommuru, Rajahmundry 533124 &middot; Mon–Sat 9:30 AM – 7:00 PM
            </span>
          </div>
          <div className="py-8 sm:py-10 px-6 sm:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1.5">
              <span className="block font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">
                25+ Years
              </span>
              <span className="block text-xs uppercase tracking-wider text-slate-300">
                Fabricating Since 1996
              </span>
            </div>
            <div className="space-y-1.5 md:border-l md:border-white/15 md:pl-4">
              <span className="block font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">
                2 Materials
              </span>
              <span className="block text-xs uppercase tracking-wider text-slate-300">
                uPVC &amp; Aluminium
              </span>
            </div>
            <div className="space-y-1.5 md:border-l md:border-white/15 md:pl-4">
              <span className="block font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">
                Family
              </span>
              <span className="block text-xs uppercase tracking-wider text-slate-300">
                Run Workshop in Bommuru
              </span>
            </div>
            <div className="space-y-1.5 md:border-l md:border-white/15 md:pl-4">
              <span className="block font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">
                Free
              </span>
              <span className="block text-xs uppercase tracking-wider text-slate-300">
                Site Measurement &amp; Quote
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SHORT CORE SYSTEMS ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">
              CORE SYSTEMS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-primary">
              Four Systems Under One Roof
            </h2>
          </div>
          <Link
            href="/catalogue"
            className="text-xs font-bold text-brand-secondary hover:underline"
          >
            Compare in Catalogue →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {serviceVerticals.map((cat) => (
            <Link
              key={cat.id}
              href={cat.id === 'mesh' ? '/mesh/mosquito-mesh' : '/' + cat.slug}
              className="group overflow-hidden rounded-xl border border-brand-border bg-white shadow-xs transition-shadow hover:shadow-md p-4 flex flex-col justify-between gap-3"
            >
              <span className="block text-sm font-bold text-brand-primary group-hover:text-brand-secondary transition-colors">
                {cat.title}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-secondary">
                Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. VERIFIED RATING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 ${
            testimonialsList.length === 1 ? 'max-w-xl mx-auto' : 'md:grid-cols-3'
          } gap-6`}
        >
          {testimonialsList.map((t) => (
            <Card key={t.id} className="border-brand-border bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="text-sm">
                      ★
                    </span>
                  ))}
                  <span className="text-sm opacity-60">★</span>
                  <span className="ml-1.5 text-xs font-extrabold text-brand-primary">
                    4.6 / 5
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-brand-muted">
                  Justdial (6 ratings)
                </span>
              </div>
              <p className="text-xs text-brand-primary italic leading-relaxed">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="border-t border-brand-light pt-3 flex justify-between items-center text-[10px]">
                <div>
                  <span className="font-bold text-brand-primary block">
                    {t.name}
                  </span>
                  <span className="text-brand-muted block">{t.role}</span>
                </div>
                <span className="text-brand-muted font-medium">
                  {t.location}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. ESTIMATOR CTA BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-primary text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-brand-primary-hover shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-secondary/20 text-brand-accent">
              <Sparkles className="w-3.5 h-3.5 text-brand-secondary" /> Quick Estimate Tool
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Get an Approximate Price Guide on WhatsApp
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              Enter your window or door size and send the summary straight to our WhatsApp (+91 95056 83584). Free site measurement in Rajahmundry before final quotation.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <Link href="/quote">
                <Button
                  size="lg"
                  className="w-full sm:w-auto font-bold bg-brand-secondary text-white hover:bg-brand-secondary-hover border-none flex items-center justify-center gap-1.5"
                >
                  Open Price Estimator <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href={formatTelHref(businessSettings.phone)}>
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto font-bold text-white hover:bg-white/10 border border-white/25 flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-brand-secondary" /> Call{' '}
                  {businessSettings.phone}
                </Button>
              </a>
              <a
                href={formatWhatsAppHref(
                  businessSettings.whatsapp,
                  DEFAULT_WA_MESSAGE
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp Now
              </a>
            </div>
            <p className="text-[11px] text-slate-300">
              Open {businessSettings.hours} &middot; {businessSettings.address}
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center relative z-10">
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-6 w-full max-w-sm space-y-4">
              <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider block">
                Sample Estimate Breakdown
              </h3>
              <div className="p-4 bg-slate-950/60 rounded-xl space-y-3 border border-white/10">
                <div className="flex justify-between text-xs gap-2">
                  <span className="text-slate-300">System</span>
                  <span className="font-bold text-white">
                    uPVC Sliding Window
                  </span>
                </div>
                <div className="flex justify-between text-xs gap-2">
                  <span className="text-slate-300">Opening Size</span>
                  <span className="font-bold text-white">
                    5 ft &times; 4 ft (20 sq.ft)
                  </span>
                </div>
                <div className="flex justify-between text-xs gap-2">
                  <span className="text-slate-300">Ref. Rate</span>
                  <span className="font-bold text-white">
                    Est. ₹450–₹600 / sq.ft*
                  </span>
                </div>
                <div className="border-t border-white/15 my-2 pt-2.5 flex justify-between font-bold text-sm text-brand-secondary">
                  <span>Approx. Total</span>
                  <span>₹9,000 – ₹12,000*</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-300 leading-relaxed text-center">
                * Illustrative estimate only for clear glass and standard white frame. Final written quote given after site measurement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
