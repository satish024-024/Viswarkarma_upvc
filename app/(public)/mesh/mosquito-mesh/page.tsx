import React from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, MessageSquare, CheckCircle2, Wrench } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { businessSettings, categoryGuides } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

export const metadata = {
  title: 'Pleated & Sliding Mosquito Mesh in Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Plain-English guide to pleated, sliding, fiberglass, and SS304 stainless steel mosquito mesh fitted in Rajahmundry.',
};

const WA_MSG = "Hello Viswakarma uPVC & Aluminium, I would like a free measurement and quote for mosquito mesh in Rajahmundry.";

export default function MosquitoMeshPage() {
  const guide = categoryGuides.find((g) => g.id === 'pleated-sliding-mesh');

  return (
    <div className="py-12 sm:py-16 space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">INSECT SCREENS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Pleated &amp; Sliding Mosquito Mesh
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Keep mosquitoes and flies out while keeping fresh evening airflow inside your rooms. We fit custom mesh shutters for new or compatible existing uPVC and aluminium windows and balcony doors.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/quote">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Estimate Price <ArrowRight className="w-4 h-4" />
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
                <span className="self-start rounded-lg bg-brand-accent px-3 py-1.5 text-xs font-bold text-brand-accent-text">
                  Est. ₹40–₹250 / sq.ft* add-on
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
                  <span className="font-bold text-brand-primary block">Mesh Media</span>
                  <span className="text-brand-muted leading-relaxed block">{guide.options.glass}</span>
                </div>
                <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                  <span className="font-bold text-brand-primary block">Frame &amp; Hardware</span>
                  <span className="text-brand-muted leading-relaxed block">{guide.options.hardware}</span>
                </div>
                <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                  <span className="font-bold text-brand-primary block">Colour Options</span>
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

      {/* Grid of Mesh Types */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="relative aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-mesh.jpg" alt="Example pleated mosquito mesh door" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute bottom-2 right-2 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>
            <CardContent className="p-6 space-y-2.5">
              <h3 className="font-bold text-base text-brand-primary">Pleated (Folding) Mesh</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Folds neatly into a side cassette when open. Good for wide balcony sliding doors and frequent-use doorways.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-accent-text bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹180–₹280 / sq.ft* add-on
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="relative aspect-[4/3] bg-white border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/ss-mesh.jpg" alt="Example SS304 stainless steel mosquito mesh" loading="lazy" className="h-full w-full object-contain p-3" />
              <span className="absolute bottom-2 right-2 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>
            <CardContent className="p-6 space-y-2.5">
              <h3 className="font-bold text-base text-brand-primary">SS304 Stainless Steel Mesh</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Strong rust-resistant wire mesh that resists tearing from pets and rodents while letting air pass through freely.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-accent-text bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹150–₹250 / sq.ft* add-on
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="relative aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-upvc.jpg" alt="Example sliding window with integrated mosquito mesh" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute bottom-2 right-2 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>
            <CardContent className="p-6 space-y-2.5">
              <h3 className="font-bold text-base text-brand-primary">Sliding &amp; Fiberglass Mesh</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Affordable, clear-view fiberglass mesh mounted inside a dedicated sliding window track for bedrooms and kitchens.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-accent-text bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹40–₹90 / sq.ft* add-on
              </span>
            </CardContent>
          </div>
        </Card>
      </div>

      <p className="text-[11px] text-brand-muted text-center">
        * Example system photos shown. Rates are estimate-only add-on guides — final written quotation provided after free site measurement in Rajahmundry.
      </p>

    </div>
  );
}
