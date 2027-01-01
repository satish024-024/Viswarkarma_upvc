import React from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, MessageSquare, CheckCircle2, Wrench } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { businessSettings, categoryGuides } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

export const metadata = {
  title: 'uPVC Windows & Office Partitions in Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Plain-English guide to uPVC sliding windows, casement windows, fixed windows, and office partitions in Rajahmundry — options, price guides, and maintenance.',
};

const ITEM_IDS = [
  'upvc-sliding-window',
  'upvc-casement-window',
  'upvc-fixed-window',
  'office-partitions',
];

const WA_MSG = "Hello Viswakarma uPVC & Aluminium, I would like a free measurement and quote for uPVC windows in Rajahmundry.";

export default function UpvcWindowsPage() {
  const items = ITEM_IDS.map((id) => categoryGuides.find((g) => g.id === id)).filter(
    (g): g is NonNullable<typeof g> => Boolean(g)
  );

  return (
    <div className="py-12 sm:py-16 space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">uPVC WINDOW SYSTEMS &amp; PARTITIONS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          uPVC Windows &amp; Office Partitions
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Below is a plain-English guide to each window type we fabricate at our Bommuru workshop in Rajahmundry — what it is, where it suits best, practical benefits, glass/hardware/colour options, approximate price guide, and how to care for it.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/upvc/configurator">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Estimate Window Price <ArrowRight className="w-4 h-4" />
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

      {/* Quick jump anchors */}
      <div className="flex flex-wrap gap-2 border-y border-brand-border py-4">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="rounded-full border border-brand-border bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-primary hover:border-brand-secondary hover:text-brand-secondary transition-colors"
          >
            {item.title}
          </a>
        ))}
      </div>

      {/* Detailed plain-English guides */}
      <div className="space-y-10">
        {items.map((item) => (
          <Card key={item.id} id={item.id} className="scroll-mt-24 overflow-hidden border-brand-border bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Image column */}
              <div className={`lg:col-span-5 relative border-b lg:border-b-0 lg:border-r border-brand-border ${item.imageFit === 'contain' ? 'bg-white' : 'bg-slate-100'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`${item.title} — example system photo`}
                  loading="lazy"
                  className={`w-full h-full aspect-[4/3] lg:aspect-auto ${item.imageFit === 'contain' ? 'object-contain p-5' : 'object-cover'}`}
                />
                <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                  {item.group}
                </span>
                <span className="absolute bottom-3 right-3 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                  Example Photo
                </span>
              </div>

              {/* Details column */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary">{item.title}</h2>
                  </div>
                  <span className="self-start rounded-lg bg-brand-accent px-3 py-1.5 text-xs font-bold text-brand-accent-text whitespace-nowrap">
                    {item.priceGuide}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm leading-relaxed">
                  <div className="space-y-1">
                    <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">What It Is</h3>
                    <p className="text-brand-muted">{item.whatItIs}</p>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">Where It Suits Best</h3>
                    <p className="text-brand-muted">{item.whereItSuits}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">Practical Benefits</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-muted">
                    {item.benefits.map((b) => (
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
                    <span className="text-brand-muted leading-relaxed block">{item.options.glass}</span>
                  </div>
                  <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                    <span className="font-bold text-brand-primary block">Hardware</span>
                    <span className="text-brand-muted leading-relaxed block">{item.options.hardware}</span>
                  </div>
                  <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                    <span className="font-bold text-brand-primary block">Colour Options</span>
                    <span className="text-brand-muted leading-relaxed block">{item.options.colour}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-brand-light text-xs">
                  <div className="flex items-start gap-2 text-brand-muted max-w-xl">
                    <Wrench className="w-4 h-4 text-brand-secondary flex-shrink-0 mt-0.5" />
                    <span><strong className="text-brand-primary">Maintenance:</strong> {item.maintenance}</span>
                  </div>
                </div>
                <p className="text-[11px] text-brand-muted">
                  * {item.priceDisclaimer}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="bg-brand-primary text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl font-bold">Need help picking the right window style?</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Share your room type or approximate size on WhatsApp. Free site measurement across Rajahmundry ({businessSettings.hours}).
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/quote">
            <Button className="bg-brand-secondary hover:bg-brand-secondary-hover text-white font-bold">
              Open Price Estimator
            </Button>
          </Link>
          <a href={formatWhatsAppHref(businessSettings.whatsapp, WA_MSG)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors">
            <MessageSquare className="w-4 h-4" /> WhatsApp Quote
          </a>
        </div>
      </div>

    </div>
  );
}
