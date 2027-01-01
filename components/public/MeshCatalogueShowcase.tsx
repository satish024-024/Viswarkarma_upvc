"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Wrench,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { businessSettings, type CategoryGuideItem } from '@/lib/data/business';
import { formatWhatsAppHref, cn } from '@/lib/utils';

interface MeshCatalogueShowcaseProps {
  items: CategoryGuideItem[];
}

function getMaterialTag(id: string): string {
  switch (id) {
    case 'fixed-fiberglass-mesh':
      return 'Fiberglass';
    case 'velcro-magnetic-mesh':
      return 'Fiberglass / Polyester';
    case 'sliding-framed-mesh':
      return 'Fiberglass / Aluminium / SS304';
    case 'openable-hinged-mesh':
      return 'SS304 / Aluminium / Fiberglass';
    case 'pleated-retractable-mesh':
      return 'Pleated Waterproof Fabric';
    case 'roller-retractable-mesh':
      return 'Coated Fiberglass';
    case 'ss304-security-mesh-door':
      return 'SS304 Stainless Steel';
    case 'aluminium-mesh':
      return 'Aluminium Wire';
    case 'polyester-pleated-mesh':
      return 'UV Polyester';
    default:
      return 'Mosquito Mesh';
  }
}

export default function MeshCatalogueShowcase({
  items,
}: MeshCatalogueShowcaseProps) {
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? '');
  const selectedItem = items.find((i) => i.id === selectedId) ?? items[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const el = document.getElementById('selected-mesh-detail');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div className="space-y-8">
      {/* Grid of all 9 mesh designs */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
        {items.map((item) => {
          const active = item.id === selectedItem?.id;
          const isContain = item.imageFit === 'contain';
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleSelect(item.id)}
              className={cn(
                'group text-left overflow-hidden rounded-2xl border-2 bg-white transition-all duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary',
                active
                  ? 'border-brand-primary ring-2 ring-brand-hero-gold/60 shadow-md'
                  : 'border-brand-border hover:border-brand-secondary/70 shadow-xs'
              )}
            >
              <div
                className={cn(
                  'relative aspect-[4/3] w-full overflow-hidden border-b border-brand-border',
                  isContain ? 'bg-white' : 'bg-slate-100'
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`${item.title} — example system photo`}
                  loading="lazy"
                  className={cn(
                    'h-full w-full transition-transform duration-300 group-hover:scale-[1.03]',
                    isContain ? 'object-contain p-2 sm:p-3' : 'object-cover'
                  )}
                />
                <span className="absolute top-2 left-2 rounded-full bg-brand-primary/90 px-2 py-0.5 text-[10px] font-bold text-brand-hero-action">
                  {getMaterialTag(item.id)}
                </span>
                <span className="absolute bottom-1.5 right-1.5 rounded bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700 border border-brand-border">
                  Example Photo
                </span>
              </div>

              <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2">
                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm lg:text-base font-extrabold text-brand-primary leading-snug">
                    {item.title}
                  </h3>
                  <span className="inline-block text-[11px] sm:text-xs font-extrabold text-brand-bronze tabular-nums">
                    {item.priceGuide}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-primary/80">
                  {active ? (
                    <>
                      <span>Viewing details</span>
                      <ChevronUp className="w-3.5 h-3.5 text-brand-secondary" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Tap for details</span>
                      <ChevronDown className="w-3.5 h-3.5 text-brand-secondary" aria-hidden="true" />
                    </>
                  )}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Mesh Full Detail Panel */}
      {selectedItem && (
        <div
          id="selected-mesh-detail"
          className="scroll-mt-24 rounded-2xl border-2 border-brand-primary/20 bg-white overflow-hidden shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div
              className={cn(
                'lg:col-span-5 relative border-b lg:border-b-0 lg:border-r border-brand-border',
                selectedItem.imageFit === 'contain' ? 'bg-white' : 'bg-slate-100'
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedItem.image}
                alt={`${selectedItem.title} — example system photo`}
                className={cn(
                  'w-full h-full aspect-[4/3] lg:aspect-auto',
                  selectedItem.imageFit === 'contain'
                    ? 'object-contain p-4'
                    : 'object-cover'
                )}
              />
              <span className="absolute top-3 left-3 bg-brand-primary text-brand-hero-action text-[10.5px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                {getMaterialTag(selectedItem.id)}
              </span>
              <span className="absolute bottom-3 right-3 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-secondary block mb-1">
                    Selected Mesh Style
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-primary">
                    {selectedItem.title}
                  </h2>
                </div>
                <span className="self-start rounded-xl bg-brand-accent px-3.5 py-2 text-xs sm:text-sm font-extrabold text-brand-accent-text whitespace-nowrap tabular-nums">
                  {selectedItem.priceGuide}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm leading-relaxed">
                <div className="space-y-1">
                  <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">
                    What It Is
                  </h3>
                  <p className="text-brand-muted">{selectedItem.whatItIs}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">
                    Where It Suits Best
                  </h3>
                  <p className="text-brand-muted">{selectedItem.whereItSuits}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">
                  Practical Benefits
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-muted">
                  {selectedItem.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-brand-border rounded-xl p-4 text-xs">
                <div className="space-y-1">
                  <span className="font-bold text-brand-primary block">Mesh Material</span>
                  <span className="text-brand-muted leading-relaxed block">
                    {selectedItem.options.glass}
                  </span>
                </div>
                <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                  <span className="font-bold text-brand-primary block">Frame &amp; Hardware</span>
                  <span className="text-brand-muted leading-relaxed block">
                    {selectedItem.options.hardware}
                  </span>
                </div>
                <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                  <span className="font-bold text-brand-primary block">Colour Options</span>
                  <span className="text-brand-muted leading-relaxed block">
                    {selectedItem.options.colour}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-brand-light text-xs flex items-start gap-2 text-brand-muted">
                <Wrench className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-brand-primary">Maintenance:</strong>{' '}
                  {selectedItem.maintenance}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={formatWhatsAppHref(
                    businessSettings.whatsapp,
                    `Hello Viswakarma uPVC & Aluminium! I'm interested in ${selectedItem.title} (${selectedItem.priceGuide}) for my home in Rajahmundry.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  WhatsApp Quote
                </a>
                <Link
                  href={`/catalogue/${selectedItem.id}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 rounded-xl border border-brand-border bg-white hover:bg-brand-light text-brand-primary text-sm font-bold transition-colors"
                >
                  Size Calculator &amp; Details
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="text-[11px] text-brand-muted">
                * {selectedItem.priceDisclaimer}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
