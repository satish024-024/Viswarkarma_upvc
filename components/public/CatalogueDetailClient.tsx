"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Phone,
  MessageSquare,
  Calculator,
  ShieldCheck,
  CheckCircle2,
  Wrench,
  Layers,
  MapPin,
} from 'lucide-react';
import { businessSettings } from '@/lib/data/business';
import {
  buildProductWhatsAppMessage,
  type CatalogueItem,
} from '@/lib/catalogue';
import { formatINR, formatTelHref, formatWhatsAppHref } from '@/lib/utils';

interface CatalogueDetailClientProps {
  item: CatalogueItem;
  relatedItems: CatalogueItem[];
}

export default function CatalogueDetailClient({
  item,
  relatedItems,
}: CatalogueDetailClientProps) {
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState<'ft' | 'in' | 'mm'>('ft');
  const [qty, setQty] = useState('1');

  const estimateSummary = useMemo(() => {
    if (item.isQuoteOnly) return null;

    const q = Math.max(1, Number.parseInt(qty || '1', 10) || 1);

    if (item.isPerUnit && item.sortPriceMin && item.sortPriceMax) {
      return {
        label: `Approx. for ${q} unit${q > 1 ? 's' : ''}`,
        range: `${formatINR(item.sortPriceMin * q)} – ${formatINR(item.sortPriceMax * q)}*`,
        areaText: null,
      };
    }

    const w = Number.parseFloat(width);
    const h = Number.parseFloat(height);
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
      return null;
    }

    let wFt = w;
    let hFt = h;
    if (unit === 'in') {
      wFt = w / 12;
      hFt = h / 12;
    } else if (unit === 'mm') {
      wFt = w / 304.8;
      hFt = h / 304.8;
    }

    const totalSqFt = wFt * hFt * q;
    if (totalSqFt <= 0 || !item.sortPriceMin || !item.sortPriceMax) return null;

    return {
      label: `Approx. for ${totalSqFt.toFixed(1)} sq.ft (${q} unit${q > 1 ? 's' : ''})`,
      range: `${formatINR(Math.round(totalSqFt * item.sortPriceMin))} – ${formatINR(Math.round(totalSqFt * item.sortPriceMax))}*`,
      areaText: `${totalSqFt.toFixed(1)} sq.ft`,
    };
  }, [item, width, height, unit, qty]);

  const waHref = formatWhatsAppHref(
    businessSettings.whatsapp,
    buildProductWhatsAppMessage(item, { width, height, unit, qty })
  );

  return (
    <div className="w-full pb-24 lg:pb-20">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-brand-muted overflow-x-auto whitespace-nowrap">
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-1 font-bold text-brand-primary hover:text-brand-secondary"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Catalogue
          </Link>
          <span>/</span>
          <span>{item.category}</span>
          <span>/</span>
          <span className="text-brand-primary font-medium truncate">
            {item.title}
          </span>
        </div>
      </div>

      {/* Main Product Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Image */}
          <div className="lg:col-span-6">
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-brand-border shadow-xs ${
                item.imageFit === 'contain' ? 'bg-white' : 'bg-slate-100'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={`${item.title} — example system photo`}
                className={`h-full w-full ${
                  item.imageFit === 'contain'
                    ? 'object-contain p-4 sm:p-8'
                    : 'object-cover'
                }`}
              />
              <span className="absolute top-3 left-3 rounded-md bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                {item.category}
              </span>
              <span className="absolute bottom-3 right-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
            </div>
          </div>

          {/* Purchase / Inquiry Panel */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Since 1996 · Free measurement in Rajahmundry</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-brand-primary leading-tight">
                {item.title}
              </h1>
            </div>

            {/* Price Guide Box */}
            <div className="rounded-xl border border-brand-border bg-brand-accent/50 p-4 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent-text block">
                Estimate Price Guide
              </span>
              <div className="text-xl sm:text-2xl font-extrabold text-brand-primary">
                {item.priceGuide}
              </div>
              <p className="text-[11px] text-brand-muted leading-relaxed">
                {item.priceDisclaimer}
              </p>
            </div>

            {/* Size & Quantity Inputs */}
            <div className="rounded-2xl border border-brand-border bg-white p-4 sm:p-5 space-y-4 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-brand-primary">
                  Optional Size &amp; Quantity
                </h3>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as 'ft' | 'in' | 'mm')}
                  aria-label="Measurement unit"
                  className="h-8 rounded-md border border-brand-border bg-slate-50 px-2 text-xs font-bold text-brand-primary"
                >
                  <option value="ft">Feet (ft)</option>
                  <option value="in">Inches (in)</option>
                  <option value="mm">Millimetres (mm)</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-brand-muted">
                    Width ({unit})
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    placeholder={unit === 'ft' ? '5' : unit === 'in' ? '60' : '1500'}
                    className="w-full h-11 rounded-lg border border-brand-border bg-slate-50 px-3 text-sm font-semibold text-brand-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-brand-muted">
                    Height ({unit})
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder={unit === 'ft' ? '4' : unit === 'in' ? '48' : '1200'}
                    className="w-full h-11 rounded-lg border border-brand-border bg-slate-50 px-3 text-sm font-semibold text-brand-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-brand-muted">
                    Qty
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    className="w-full h-11 rounded-lg border border-brand-border bg-slate-50 px-3 text-sm font-semibold text-brand-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </label>
              </div>

              {estimateSummary && (
                <div className="rounded-lg bg-slate-50 border border-brand-border px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="text-brand-muted font-medium">
                    {estimateSummary.label}
                  </span>
                  <span className="font-extrabold text-brand-primary text-sm">
                    {estimateSummary.range}
                  </span>
                </div>
              )}

              {/* CTAs */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 text-sm font-bold shadow-xs transition-colors"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Order on WhatsApp
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={formatTelHref(businessSettings.phone)}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-white hover:bg-slate-50 text-brand-primary px-4 py-3 text-sm font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-secondary shrink-0" aria-hidden="true" />
                    Call {businessSettings.phone}
                  </a>
                  <Link
                    href="/quote"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white px-4 py-3 text-sm font-bold transition-colors"
                  >
                    <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Get Estimate
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Product Details (only visible on detail page) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-brand-primary flex items-center gap-2">
              <Layers className="w-4 h-4 text-brand-secondary" aria-hidden="true" />
              What It Is
            </h2>
            <p className="text-sm text-brand-muted leading-relaxed">
              {item.whatItIs}
            </p>
            <div className="pt-2 border-t border-brand-light">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-primary flex items-center gap-1.5 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-secondary" aria-hidden="true" />
                Where It Suits Best
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                {item.whereItSuits}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-brand-primary flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              Key Benefits
            </h2>
            <ul className="space-y-2.5 text-sm text-brand-primary">
              {item.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary mt-2 shrink-0" />
                  <span className="leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-brand-primary">
              Options Available
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-brand-secondary">
                  Glass / Mesh Media
                </dt>
                <dd className="text-brand-muted mt-0.5 leading-relaxed">
                  {item.options.glass}
                </dd>
              </div>
              <div className="pt-2 border-t border-brand-light">
                <dt className="text-xs font-bold uppercase tracking-wider text-brand-secondary">
                  Hardware &amp; Seals
                </dt>
                <dd className="text-brand-muted mt-0.5 leading-relaxed">
                  {item.options.hardware}
                </dd>
              </div>
              <div className="pt-2 border-t border-brand-light">
                <dt className="text-xs font-bold uppercase tracking-wider text-brand-secondary">
                  Colour &amp; Finish
                </dt>
                <dd className="text-brand-muted mt-0.5 leading-relaxed">
                  {item.options.colour}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-brand-primary flex items-center gap-2">
              <Wrench className="w-4 h-4 text-brand-secondary" aria-hidden="true" />
              Care &amp; Maintenance
            </h2>
            <p className="text-sm text-brand-muted leading-relaxed">
              {item.maintenance}
            </p>
            <div className="rounded-xl bg-slate-50 border border-brand-border p-4 text-xs text-brand-muted leading-relaxed">
              <strong className="text-brand-primary block mb-1">
                Workshop Location
              </strong>
              {businessSettings.address}
              <br />
              {businessSettings.hours}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedItems.length > 0 && (
          <div className="mt-12 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-brand-primary">
                More in {item.category}
              </h2>
              <Link
                href="/catalogue"
                className="text-xs font-bold text-brand-secondary hover:underline"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/catalogue/${rel.id}`}
                  className="group overflow-hidden rounded-xl border border-brand-border bg-white shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden border-b border-brand-border ${
                      rel.imageFit === 'contain' ? 'bg-white' : 'bg-slate-100'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={rel.image}
                      alt={`${rel.title} — example photo`}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        rel.imageFit === 'contain'
                          ? 'object-contain p-2'
                          : 'object-cover'
                      }`}
                    />
                    <span className="absolute bottom-1.5 right-1.5 rounded bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700 border border-brand-border">
                      Example Photo
                    </span>
                  </div>
                  <div className="p-3 space-y-1">
                    <span className="text-xs font-bold text-brand-primary block line-clamp-2 group-hover:text-brand-secondary">
                      {rel.title}
                    </span>
                    <span className="text-xs font-extrabold text-brand-secondary block">
                      {rel.shortPrice}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
