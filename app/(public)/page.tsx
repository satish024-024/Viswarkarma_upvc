"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Phone, 
  MessageSquare, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  VolumeX, 
  Thermometer, 
  Droplets,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { businessSettings, categoryShowcase, serviceVerticals, testimonialsList } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

const DEFAULT_WA_MESSAGE = "Hello Viswakarma uPVC & Aluminium, I would like a free site measurement and quote in Rajahmundry.";

export default function Homepage() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Scrolling scrubs the hero video: scroll down, the slide opens.
  useEffect(() => {
    let raf = 0;
    let target = 0;
    let progress = 0;
    let requested = -1;
    let last = 0;
    // ChatGPT Astra technique: frame-quantized seeks, never queue while seeking, smooth push-in zoom.
    const tick = (now: number) => {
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
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const hero = heroRef.current, video = videoRef.current;
      if (!hero || !video || !video.duration) return;
      const total = hero.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / total));
      target = progress;
    };
    onScroll();
    raf = requestAnimationFrame(tick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  
  return (
    <div className="w-full space-y-16 sm:space-y-24 pb-20">
      
      {/* 1. HERO: scroll plays the door-opening video */}
      <section ref={heroRef} className="relative h-[220vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <video ref={videoRef} poster="/door/wide.jpg" muted playsInline preload="auto" disablePictureInPicture aria-label="Sliding door opening" className="absolute inset-0 h-full w-full object-cover origin-[48%_45%] md:origin-[64%_45%]"><source src="/door/portrait.mp4" media="(max-aspect-ratio: 4/5)" type="video/mp4" /><source src="/door/wide.mp4" type="video/mp4" /></video>
          <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/55 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-brand-accent text-brand-accent-text">
                <Award className="w-3.5 h-3.5" /> 25+ Years (Since 1996) Fabrication in Bommuru
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-primary leading-tight">
                uPVC & Aluminium <span className="text-brand-secondary font-medium">Windows and Doors</span> in Rajahmundry
              </h1>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-xl">
                We custom-fabricate window and door systems at our Bommuru workshop and install them across Rajahmundry. Free site measurement, written quotation, WhatsApp quote in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/quote" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full font-bold flex items-center justify-center gap-2">
                    Configure Price Estimate <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <a href={formatTelHref(businessSettings.phone)} className="w-full sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full font-bold flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4 text-brand-secondary" /> Call {businessSettings.phone}
                  </Button>
                </a>
                <a href={formatWhatsAppHref(businessSettings.whatsapp, DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-lg transition-all duration-300 shadow-xs">
                  <MessageSquare className="w-4.5 h-4.5" /> WhatsApp
                </a>
              </div>
              <p className="text-xs font-semibold text-brand-muted">Scroll — the slide opens ↓</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">WHAT WE FABRICATE</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-primary">
              Four Core Systems Under One Roof
            </h2>
          </div>
          <span className="text-[11px] text-brand-muted">Example system photos shown</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {serviceVerticals.map((cat) => (
            <Link
              key={cat.id}
              href={cat.id === 'mesh' ? '/mesh/mosquito-mesh' : '/' + cat.slug}
              className="group overflow-hidden rounded-xl border border-brand-border bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-brand-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cat.image} alt={`${cat.title} — example photo`} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute bottom-2 right-2 rounded bg-white/90 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700 border border-brand-border">
                  Example Photo
                </span>
              </div>
              <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2">
                <span className="block text-xs sm:text-sm font-bold text-brand-primary group-hover:text-brand-secondary transition-colors">{cat.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-secondary flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. SINCE-1996 TRUST STRIP & STATS */}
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
              <span className="block font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">25+ Years</span>
              <span className="block text-xs uppercase tracking-wider text-slate-300">Fabricating Since 1996</span>
            </div>
            <div className="space-y-1.5 md:border-l md:border-white/15 md:pl-4">
              <span className="block font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">2 Materials</span>
              <span className="block text-xs uppercase tracking-wider text-slate-300">uPVC &amp; Aluminium</span>
            </div>
            <div className="space-y-1.5 md:border-l md:border-white/15 md:pl-4">
              <span className="block font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">Family</span>
              <span className="block text-xs uppercase tracking-wider text-slate-300">Run Workshop in Bommuru</span>
            </div>
            <div className="space-y-1.5 md:border-l md:border-white/15 md:pl-4">
              <span className="block font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">Free</span>
              <span className="block text-xs uppercase tracking-wider text-slate-300">Site Measurement &amp; Quote</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FLAGSHIP UPVC SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left info column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">uPVC WINDOWS &amp; DOORS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
              uPVC Systems, Built to Your Opening Size
            </h2>
            <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
              We fabricate UV-stabilized uPVC profiles at our Bommuru workshop so frames hold their colour and shape in Rajahmundry summers. Each frame gets galvanized steel reinforcement inside, corner welding, and rubber weather seals to cut street dust, noise, and monsoon leaks.
            </p>

            {/* Practical benefit grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div className="flex gap-3">
                <VolumeX className="w-5 h-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-xs text-brand-primary">Quieter Rooms</span>
                  <span className="block text-xs text-brand-muted mt-0.5 leading-relaxed">Tight gaskets and optional double-glazed glass reduce road and traffic noise.</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Thermometer className="w-5 h-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-xs text-brand-primary">Less Summer Heat</span>
                  <span className="block text-xs text-brand-muted mt-0.5 leading-relaxed">uPVC frames do not conduct heat like plain metal, helping AC rooms stay cooler.</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Droplets className="w-5 h-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-xs text-brand-primary">Monsoon Drainage</span>
                  <span className="block text-xs text-brand-muted mt-0.5 leading-relaxed">Water drainage slots and perimeter rubber seals push rainwater back outside.</span>
                </div>
              </div>
              <div className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-xs text-brand-primary">Multi-Point Locks</span>
                  <span className="block text-xs text-brand-muted mt-0.5 leading-relaxed">Locks latch at multiple points into the steel-reinforced frame for firm closing.</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/upvc/windows">
                <Button variant="secondary" size="sm" className="font-bold">uPVC Windows Guide</Button>
              </Link>
              <Link href="/upvc/doors">
                <Button variant="secondary" size="sm" className="font-bold">uPVC Doors Guide</Button>
              </Link>
              <Link href="/upvc/configurator">
                <Button size="sm" className="font-bold flex items-center gap-1.5">
                  Estimate uPVC <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right process column */}
          <div className="lg:col-span-6 bg-white border border-brand-border rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            <h3 className="text-xs font-bold text-brand-primary uppercase tracking-wider block border-b border-brand-border pb-3">
              How Our Bommuru Workshop Works
            </h3>
            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-brand-primary text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <span className="font-bold text-sm text-brand-primary block">Free Site Measurement</span>
                  <span className="text-xs text-brand-muted block mt-1 leading-relaxed">We visit your site in Rajahmundry to measure every opening, note old frame removal needs, and share a clear written quotation.</span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-brand-primary text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <span className="font-bold text-sm text-brand-primary block">Local Fabrication in Bommuru</span>
                  <span className="text-xs text-brand-muted block mt-1 leading-relaxed">Profiles are cut to size, reinforced with galvanized steel, welded, and fitted with glass and hardware at our workshop.</span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-brand-primary text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <span className="font-bold text-sm text-brand-primary block">Fitting &amp; Silicone Sealing</span>
                  <span className="text-xs text-brand-muted block mt-1 leading-relaxed">Our team removes old frames if needed, anchors the new units plumb, tests every lock and roller, and seals edges with weather-grade silicone.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ALUMINIUM SECTION */}
      <section className="bg-slate-50/80 py-16 sm:py-20 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Specs Card */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="border border-brand-border bg-white rounded-2xl p-6 sm:p-7 space-y-4 shadow-xs">
                <span className="text-[10px] font-bold text-brand-secondary block uppercase tracking-wider">WHEN TO PICK ALUMINIUM</span>
                <h4 className="font-bold text-lg text-brand-primary">Slim Frames for Wide Glass Spans</h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Aluminium alloy (6063 T6 grade) is stronger than uPVC for very tall or wide panels. It lets us keep the frame border narrow so more daylight enters your room.
                </p>
                <div className="p-4 bg-slate-50 rounded-xl space-y-2.5 border border-brand-border">
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-muted">Best For</span>
                    <span className="font-bold text-brand-primary">Wide Balconies &amp; Shops</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-muted">Surface Finishes</span>
                    <span className="font-bold text-brand-primary">Powder Coated &amp; Anodized</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-muted">Mesh Compatibility</span>
                    <span className="font-bold text-brand-primary">Sliding &amp; Pleated Tracks</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right content info */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">ALUMINIUM SYSTEMS</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
                Slim Aluminium Windows &amp; Balcony Doors
              </h2>
              <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                A practical choice for modern home balconies, glass partitions, shopfronts, and wide sliding doors. Aluminium frames hold heavy toughened glass steadily without sagging or rusting in coastal humidity.
              </p>
              
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-primary font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary mt-2 flex-shrink-0"></span>
                  <span>Narrower frame borders give you a larger clear glass view.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary mt-2 flex-shrink-0"></span>
                  <span>Powder-coated and anodized colours resist peeling, fading, and rust.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary mt-2 flex-shrink-0"></span>
                  <span>Heavy-duty bottom rollers keep tall balcony doors sliding easily.</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link href="/aluminium/windows">
                  <Button variant="secondary" size="sm" className="font-bold">Aluminium Windows Guide</Button>
                </Link>
                <Link href="/aluminium/doors">
                  <Button variant="secondary" size="sm" className="font-bold">Aluminium Doors Guide</Button>
                </Link>
                <Link href="/aluminium/configurator">
                  <Button size="sm" className="font-bold flex items-center gap-1.5">
                    Estimate Aluminium <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. COMPLETE CATEGORY CATALOGUE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">ALL CATEGORIES &amp; GUIDE</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-primary">
              Windows, Doors, Mesh &amp; Glass Systems
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              Tap any card to read what it is, where it suits, glass &amp; hardware options, estimate price guide, and maintenance tips. Example system photos shown.
            </p>
          </div>
          <Link href="/projects" className="text-xs font-bold text-brand-secondary hover:underline whitespace-nowrap">
            View Systems Gallery &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categoryShowcase.map((item) => (
            <Link key={item.id} href={item.href} className="group">
              <Card className="h-full overflow-hidden border-brand-border bg-white flex flex-col justify-between transition-shadow hover:shadow-md">
                <div>
                  <div className={`${item.imageFit === 'contain' ? 'bg-white' : 'bg-slate-100'} border-b border-brand-border aspect-[4/3] w-full relative overflow-hidden`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={`${item.title} — example system photo`}
                      loading="lazy"
                      className={`h-full w-full ${item.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover'} group-hover:scale-105 transition-transform duration-300`}
                    />
                    <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                      {item.group}
                    </span>
                    <span className="absolute bottom-2 right-2 rounded bg-white/90 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700 border border-brand-border">
                      Example Photo
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="font-bold text-sm text-brand-primary group-hover:text-brand-secondary transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      {item.benefit}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-2 border-t border-brand-light flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-bold text-brand-accent-text bg-brand-accent px-2 py-0.5 rounded">
                    {item.priceGuide}
                  </span>
                  <span className="text-brand-primary font-semibold group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                    Read guide &rarr;
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <p className="text-[11px] text-brand-muted text-center">
          * Estimate-only price guides based on reference rates for standard sizes. Final written quotation provided after free site measurement in Rajahmundry.
        </p>

        {/* Verified public rating */}
        <div className={`grid grid-cols-1 ${testimonialsList.length === 1 ? 'max-w-xl mx-auto' : 'md:grid-cols-3'} gap-6 pt-4`}>
          {testimonialsList.map((t) => (
            <Card key={t.id} className="border-brand-border bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="text-sm">★</span>
                  ))}
                  <span className="text-sm opacity-60">★</span>
                  <span className="ml-1.5 text-xs font-extrabold text-brand-primary">4.6 / 5</span>
                </div>
                <span className="text-[10px] font-semibold text-brand-muted">Justdial (6 ratings)</span>
              </div>
              <p className="text-xs text-brand-primary italic leading-relaxed">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="border-t border-brand-light pt-3 flex justify-between items-center text-[10px]">
                <div>
                  <span className="font-bold text-brand-primary block">{t.name}</span>
                  <span className="text-brand-muted block">{t.role}</span>
                </div>
                <span className="text-brand-muted font-medium">{t.location}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. ESTIMATOR CTA BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-primary text-white rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden border border-brand-primary-hover shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-5 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-secondary/20 text-brand-accent">
              <Sparkles className="w-3.5 h-3.5 text-brand-secondary" /> Quick Estimate Tool
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Get an Approximate Price Guide on WhatsApp
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              Pick uPVC or Aluminium, enter your window or door width and height, and send the summary straight to our WhatsApp ({businessSettings.whatsapp}). Free site measurement in Rajahmundry before final quotation.
            </p>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <Link href="/quote">
                <Button size="lg" className="w-full sm:w-auto font-bold bg-brand-secondary text-white hover:bg-brand-secondary-hover border-none flex items-center justify-center gap-1.5">
                  Open Price Estimator <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href={formatTelHref(businessSettings.phone)}>
                <Button variant="ghost" size="lg" className="w-full sm:w-auto font-bold text-white hover:bg-white/10 border border-white/25 flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4 text-brand-secondary" /> Call {businessSettings.phone}
                </Button>
              </a>
              <a href={formatWhatsAppHref(businessSettings.whatsapp, DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors">
                <MessageSquare className="w-4 h-4" /> WhatsApp Now
              </a>
            </div>
            <p className="text-[11px] text-slate-300">
              Open {businessSettings.hours} &middot; {businessSettings.address}
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center relative z-10">
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-6 w-full max-w-sm space-y-4">
              <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider block">Sample Estimate Breakdown</h3>
              <div className="p-4 bg-slate-950/60 rounded-xl space-y-3 border border-white/10">
                <div className="flex justify-between text-xs gap-2">
                  <span className="text-slate-300">System</span>
                  <span className="font-bold text-white">uPVC Sliding Window</span>
                </div>
                <div className="flex justify-between text-xs gap-2">
                  <span className="text-slate-300">Opening Size</span>
                  <span className="font-bold text-white">5 ft &times; 4 ft (20 sq.ft)</span>
                </div>
                <div className="flex justify-between text-xs gap-2">
                  <span className="text-slate-300">Ref. Rate</span>
                  <span className="font-bold text-white">Est. ₹450–₹600 / sq.ft*</span>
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

      {/* 7. MESH / GLASS SUPPORT SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Mosquito protection systems */}
        <Card className="border-brand-border p-6 sm:p-8 flex flex-col justify-between bg-white hover:bg-slate-50/40">
          <div className="space-y-4">
            <span className="px-3 py-1 rounded bg-brand-light text-brand-primary text-xs font-bold uppercase tracking-wider inline-block">
              Mosquito Mesh
            </span>
            <h3 className="text-xl font-extrabold text-brand-primary">
              Pleated, Sliding &amp; SS304 Mesh
            </h3>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              Keep mosquitoes out while keeping Rajahmundry evening breeze moving through your home. We fit insect screens into new or compatible existing window and balcony door frames.
            </p>
            <ul className="space-y-1.5 text-xs text-brand-muted">
              <li>&middot; <strong>Fiberglass sliding mesh</strong>: Affordable, clear view for bedroom windows.</li>
              <li>&middot; <strong>SS304 stainless steel mesh</strong>: Rust-resistant, stronger against pets and rodents.</li>
              <li>&middot; <strong>Pleated folding mesh</strong>: Folds neatly to the side on wide balcony doors.</li>
            </ul>
          </div>
          <div className="pt-6">
            <Link href="/mesh/mosquito-mesh">
              <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1">
                Read Mesh Guide <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </Card>

        {/* Glass railings & elevation glass */}
        <Card className="border-brand-border p-6 sm:p-8 flex flex-col justify-between bg-white hover:bg-slate-50/40">
          <div className="space-y-4">
            <span className="px-3 py-1 rounded bg-brand-light text-brand-primary text-xs font-bold uppercase tracking-wider inline-block">
              Glass Work
            </span>
            <h3 className="text-xl font-extrabold text-brand-primary">
              Glass Railings &amp; Elevation Glazing
            </h3>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              Clean safety glass barriers for balconies and staircases, plus exterior aluminium-and-glass facades for shops, offices, and modern homes in Rajahmundry.
            </p>
            <ul className="space-y-1.5 text-xs text-brand-muted">
              <li>&middot; <strong>Toughened &amp; laminated glass</strong>: Safer strength for balconies and railings.</li>
              <li>&middot; <strong>SS spigots &amp; U-channels</strong>: Corrosion-resistant mounting hardware.</li>
              <li>&middot; <strong>Elevation glass</strong>: Curtain wall grids and spider-fitting exterior fronts.</li>
            </ul>
          </div>
          <div className="pt-6 flex flex-wrap gap-3">
            <Link href="/glass-railing">
              <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1">
                Glass Railing Guide <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
            <Link href="/elevation-work">
              <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1">
                Elevation Glass Guide <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </Card>

      </section>

    </div>
  );
}
