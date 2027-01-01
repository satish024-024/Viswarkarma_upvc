import React from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { businessSettings } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

export const metadata = {
  title: 'Aluminium Windows & Doors in Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Slim aluminium windows and balcony doors fabricated in Bommuru, Rajahmundry. Powder-coated and anodized finishes.',
};

const WA_MSG = "Hello Viswakarma uPVC & Aluminium, I would like a free measurement and quote for aluminium windows/doors in Rajahmundry.";

export default function AluminiumOverviewPage() {
  return (
    <div className="py-12 sm:py-16 space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Hero Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">ALUMINIUM SYSTEMS &middot; SINCE 1996</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight leading-tight">
            Slim Aluminium Windows &amp; Doors
          </h1>
          <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
            Aluminium profiles (commonly 6063 T6 alloy) give strong structural support with narrower frame borders than uPVC. That makes them a practical choice for wide balconies, tall sliding glass doors, shopfronts, and modern elevations.
          </p>
          <p className="text-brand-muted text-sm leading-relaxed">
            Available in powder-coated colours (white, black, grey, brown) or anodized metallic finishes that resist rust and humidity.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/aluminium/configurator">
              <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
                Estimate Aluminium Price <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href={formatTelHref(businessSettings.phone)}>
              <Button variant="secondary" className="font-bold flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-brand-secondary" /> {businessSettings.phone}
              </Button>
            </a>
            <a href={formatWhatsAppHref(businessSettings.whatsapp, WA_MSG)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-lg transition-colors">
              <MessageSquare className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-xs">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/cat-aluminium.jpg"
                alt="Example slim aluminium sliding window system"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="absolute bottom-2 right-2 rounded bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>
            <span className="block px-4 py-2 text-[11px] text-brand-muted bg-slate-50 border-t border-brand-border">
              Example system photo — custom sizes fabricated at our Bommuru workshop.
            </span>
          </div>
          <div className="bg-slate-50 border border-brand-border p-5 rounded-2xl space-y-3">
            <h3 className="text-xs font-bold text-brand-primary uppercase tracking-wider block border-b border-brand-border pb-2">Quick Summary</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-brand-muted">Best For</span>
                <span className="text-brand-primary font-bold text-right">Wide Balconies, Shops &amp; Elevations</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-brand-muted">Alloy Grade</span>
                <span className="text-brand-primary font-bold text-right">6063 T6 Structural</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-brand-muted">Surface Finishes</span>
                <span className="text-brand-primary font-bold text-right">Powder Coated &amp; Anodized</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-brand-muted">Maintenance</span>
                <span className="text-brand-primary font-bold text-right">Soft cloth wipe &amp; track vacuum</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-vertical links grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-brand-border pt-12">
        <Card className="border-brand-border overflow-hidden flex flex-col justify-between bg-white">
          <div>
            <div className="relative aspect-video bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-aluminium.jpg" alt="Example aluminium sliding window" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute bottom-2 right-2 rounded bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>
            <div className="p-6 sm:p-8 pb-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-brand-primary">Aluminium Windows</h2>
                <span className="text-[11px] font-bold text-brand-accent-text bg-brand-accent px-2.5 py-0.5 rounded">Est. ₹450–₹1,450/sq.ft*</span>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Plain-English guide to Aluminium Sliding Windows, Casement Windows, and slim-frame Office Partitions — with options, price guide, and maintenance tips.
              </p>
            </div>
          </div>
          <div className="px-6 sm:px-8 pb-6 sm:pb-8">
            <Link href="/aluminium/windows">
              <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1">
                Read Windows Guide <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </Card>

        <Card className="border-brand-border overflow-hidden flex flex-col justify-between bg-white">
          <div>
            <div className="relative aspect-video bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/glass-sliding-door.jpg" alt="Example aluminium sliding patio door" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute bottom-2 right-2 rounded bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>
            <div className="p-6 sm:p-8 pb-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-brand-primary">Aluminium Balcony Doors</h2>
                <span className="text-[11px] font-bold text-brand-accent-text bg-brand-accent px-2.5 py-0.5 rounded">Est. ₹650–₹1,200/sq.ft*</span>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Plain-English guide to wide sliding, lift-and-slide, and bi-fold aluminium doors for balconies, decks, and patios.
              </p>
            </div>
          </div>
          <div className="px-6 sm:px-8 pb-6 sm:pb-8">
            <Link href="/aluminium/doors">
              <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1">
                Read Doors Guide <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
      <p className="text-[11px] text-brand-muted text-center">
        * Estimate-only price guides based on standard sizes and clear glass. Final written quotation provided after free site measurement in Rajahmundry.
      </p>

    </div>
  );
}
