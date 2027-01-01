import React from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, MessageSquare, CheckCircle2, Wrench } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { businessSettings, categoryGuides } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

export const metadata = {
  title: 'Glass Railing in Rajahmundry | Balcony & Stair Safety Glass | Viswakarma uPVC & Aluminium',
  description: 'Plain-English guide to frameless toughened glass railings for balconies, terraces, and stairs in Rajahmundry.',
};

const WA_MSG = "Hello Viswakarma uPVC & Aluminium, I would like a free site survey and written quote for glass railing in Rajahmundry.";

export default function GlassRailingPage() {
  const guide = categoryGuides.find((g) => g.id === 'glass-railing');

  return (
    <div className="py-12 sm:py-16 space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">BALCONY &amp; STAIR GLASS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Glass Railing for Balconies &amp; Stairs
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Safety glass barriers held by stainless steel floor spigots or aluminium U-channels. Below is a plain-English guide covering what it is, where it suits, glass and fitting options, maintenance, and how pricing works.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/contact">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Book Free Site Survey <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <a href={formatTelHref(businessSettings.phone)}>
            <Button variant="secondary" className="font-bold flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-brand-secondary" /> Call {businessSettings.phone}
            </Button>
          </a>
          <a href={formatWhatsAppHref(businessSettings.whatsapp, WA_MSG)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-lg transition-colors">
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>

      {/* Main plain-English guide */}
      {guide && (
        <Card id={guide.id} className="scroll-mt-24 overflow-hidden border-brand-border bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative border-b lg:border-b-0 lg:border-r border-brand-border bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={guide.image}
                alt={`${guide.title} — example system photo`}
                loading="lazy"
                className="w-full h-full aspect-[4/3] lg:aspect-auto object-cover"
              />
              <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                {guide.group}
              </span>
              <span className="absolute bottom-3 right-3 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary">{guide.title}</h2>
                <span className="self-start rounded-lg bg-brand-accent px-3 py-1.5 text-xs font-bold text-brand-accent-text whitespace-nowrap">
                  {guide.priceGuide}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm leading-relaxed">
                <div className="space-y-1">
                  <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">What It Is</h3>
                  <p className="text-brand-muted">{guide.whatItIs}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">Where It Suits Best</h3>
                  <p className="text-brand-muted">{guide.whereItSuits}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">Practical Benefits</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-muted">
                  {guide.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-secondary flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-brand-border rounded-xl p-4 text-xs">
                <div className="space-y-1">
                  <span className="font-bold text-brand-primary block">Glass Options</span>
                  <span className="text-brand-muted leading-relaxed block">{guide.options.glass}</span>
                </div>
                <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                  <span className="font-bold text-brand-primary block">Fittings</span>
                  <span className="text-brand-muted leading-relaxed block">{guide.options.hardware}</span>
                </div>
                <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                  <span className="font-bold text-brand-primary block">Colour / Finish</span>
                  <span className="text-brand-muted leading-relaxed block">{guide.options.colour}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-brand-light text-xs flex items-start gap-2 text-brand-muted">
                <Wrench className="w-4 h-4 text-brand-secondary flex-shrink-0 mt-0.5" />
                <span><strong className="text-brand-primary">Maintenance:</strong> {guide.maintenance}</span>
              </div>
              <p className="text-[11px] text-brand-muted">
                * {guide.priceDisclaimer}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Mounting options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-brand-border bg-white overflow-hidden">
          <div className="relative aspect-[16/10] bg-slate-100 border-b border-brand-border overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/cat-glass.jpg" alt="Example frameless balcony glass railing with stainless steel spigots" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute bottom-2 right-2 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
              Example Photo
            </span>
          </div>
          <CardContent className="p-6 space-y-2">
            <h3 className="font-bold text-lg text-brand-primary">Frameless Spigot Systems</h3>
            <p className="text-xs text-brand-muted leading-relaxed">
              Toughened or laminated safety glass held by stainless steel floor spigots, leaving clean gaps for rainwater drainage on open balconies.
            </p>
          </CardContent>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden">
          <div className="relative aspect-[16/10] bg-slate-100 border-b border-brand-border overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero-poster.jpg" alt="Example architectural glass railing and balcony opening" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute bottom-2 right-2 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
              Example Photo
            </span>
          </div>
          <CardContent className="p-6 space-y-2">
            <h3 className="font-bold text-lg text-brand-primary">U-Channel Profiles &amp; Handrails</h3>
            <p className="text-xs text-brand-muted leading-relaxed">
              Glass panels seated inside floor-mounted aluminium U-channels with a slim stainless steel top handrail for straight alignment and extra grip.
            </p>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
