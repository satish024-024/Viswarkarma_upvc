"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Phone,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { businessSettings } from '@/lib/data/business';
import {
  CATALOGUE_CATEGORIES,
  catalogueItems,
  buildProductWhatsAppMessage,
  type CatalogueCategory,
} from '@/lib/catalogue';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';
import ProfileColoursSection from '@/components/public/ProfileColoursSection';
import {
  WindowSashDiagram,
  getWindowAnimationKind,
  getAnimationLabel,
} from '@/components/public/WindowSashDiagram';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Low to High' },
  { value: 'price-desc', label: 'High to Low' },
];

export default function CatalogueClient() {
  const [selectedCategory, setSelectedCategory] = useState<CatalogueCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [tappedOpenIds, setTappedOpenIds] = useState<Record<string, boolean>>({});

  const toggleCardAnimation = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setTappedOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<CatalogueCategory, number> = {
      All: catalogueItems.length,
      'uPVC Windows': 0,
      'uPVC Doors': 0,
      Aluminium: 0,
      Mesh: 0,
      Glass: 0,
    };
    for (const item of catalogueItems) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = catalogueItems.filter((item) => {
      const catMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.group.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'featured') return matches;

    return [...matches].sort((a, b) => {
      // Always place quote-on-survey items after priced items when sorting by price
      if (a.isQuoteOnly && !b.isQuoteOnly) return 1;
      if (!a.isQuoteOnly && b.isQuoteOnly) return -1;
      if (a.isQuoteOnly && b.isQuoteOnly) return 0;

      const aPrice = a.sortPriceMin ?? 0;
      const bPrice = b.sortPriceMin ?? 0;

      return sortBy === 'price-asc' ? aPrice - bPrice : bPrice - aPrice;
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="w-full pb-24 lg:pb-20">
      {/* Compact Catalogue Header */}
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-secondary">
                Viswakarma · Bommuru, Rajahmundry
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-primary mt-0.5">
                Product Catalogue
              </h1>
            </div>
            <p className="text-xs text-brand-muted">
              {filteredItems.length} of {catalogueItems.length} items · Estimate prices only* · Example photos shown
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-brand-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-3">
          {/* Category Chips */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Filter by category"
          >
            {CATALOGUE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors border cursor-pointer min-h-[38px] ${
                    active
                      ? 'bg-brand-primary text-white border-brand-primary shadow-xs'
                      : 'bg-slate-50 text-brand-primary border-brand-border hover:bg-slate-100'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-brand-muted border border-brand-border'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Row */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search windows, doors, mesh, glass..."
                aria-label="Search catalogue"
                className="w-full h-10 pl-9 pr-9 rounded-lg border border-brand-border bg-slate-50 text-sm text-brand-primary placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-brand-muted hover:text-brand-primary cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="radiogroup"
              aria-label="Sort products by price"
            >
              <SlidersHorizontal
                className="w-3.5 h-3.5 text-brand-muted shrink-0 mr-0.5"
                aria-hidden="true"
              />
              {SORT_OPTIONS.map((opt) => {
                const active = sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSortBy(opt.value)}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer min-h-[36px] ${
                      active
                        ? 'bg-brand-primary text-white border-brand-primary'
                        : 'bg-slate-50 text-brand-primary border-brand-border hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6">
        {(selectedCategory === 'All' || selectedCategory === 'uPVC Windows') && (
          <ProfileColoursSection />
        )}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-brand-border rounded-2xl p-10 text-center space-y-3">
            <p className="text-base font-bold text-brand-primary">
              No matching items found
            </p>
            <p className="text-xs text-brand-muted">
              Try a different search term or reset the category filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center justify-center rounded-lg bg-brand-primary px-4 py-2 text-xs font-bold text-white hover:bg-brand-primary-hover cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredItems.map((item) => {
              const waHref = formatWhatsAppHref(
                businessSettings.whatsapp,
                buildProductWhatsAppMessage(item)
              );
              const detailHref = `/catalogue/${item.id}`;

              return (
                <article
                  key={item.id}
                  onMouseEnter={() => setHoveredItemId(item.id)}
                  onMouseLeave={() => setHoveredItemId((curr) => (curr === item.id ? null : curr))}
                  className="group flex flex-col overflow-hidden rounded-xl border border-brand-border bg-white shadow-xs hover:shadow-md transition-shadow"
                >
                  {/* Clickable Card Top (image + name + category + price + trust line) */}
                  <Link
                    href={detailHref}
                    onFocus={() => setHoveredItemId(item.id)}
                    onBlur={() => setHoveredItemId((curr) => (curr === item.id ? null : curr))}
                    className="flex flex-col flex-1"
                  >
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden border-b border-brand-border ${
                        item.imageFit === 'contain' || item.image.endsWith('.svg')
                          ? 'bg-slate-50'
                          : 'bg-slate-100'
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
                      {item.category === 'uPVC Windows' && (() => {
                        const kind = getWindowAnimationKind(item.id);
                        const canAnimate = kind !== 'fixed' && kind !== 'closed';
                        const isOpen =
                          canAnimate &&
                          (Boolean(tappedOpenIds[item.id]) || hoveredItemId === item.id);
                        return (
                          <button
                            type="button"
                            onClick={(e) => toggleCardAnimation(e, item.id)}
                            aria-label={`${
                              isOpen ? 'Close' : 'Animate open'
                            } ${item.title} diagram`}
                            aria-pressed={isOpen}
                            className="absolute top-2 left-2 z-10 flex flex-col items-start gap-1 cursor-pointer group/diag focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                          >
                            <div
                              className={`rounded-xl bg-white/95 backdrop-blur-xs p-1.5 border-2 shadow-md transition-colors ${
                                isOpen
                                  ? 'border-brand-primary'
                                  : 'border-brand-border/90 group-hover/diag:border-brand-secondary'
                              }`}
                            >
                              <WindowSashDiagram
                                typeId={item.id}
                                open={isOpen}
                                size="medium"
                                showArrows={canAnimate}
                              />
                            </div>
                            <span
                              className={`rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wide shadow-xs transition-colors ${
                                isOpen
                                  ? 'bg-emerald-700 text-white'
                                  : 'bg-brand-primary/92 text-white'
                              }`}
                            >
                              {isOpen
                                ? 'Open · Tap'
                                : canAnimate
                                  ? `${getAnimationLabel(kind)} · Tap`
                                  : 'Fixed'}
                            </span>
                          </button>
                        );
                      })()}
                      <span className="absolute bottom-1.5 right-1.5 rounded bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700 border border-brand-border">
                        {item.image.endsWith('.svg') ? 'Diagram' : 'Example Photo'}
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-3.5 flex flex-col flex-1 justify-between gap-2">
                      <div className="space-y-1">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wide text-brand-secondary">
                          {item.category}
                        </span>
                        <h2 className="font-sans text-xs sm:text-sm font-bold text-brand-primary leading-snug line-clamp-2 group-hover:text-brand-secondary transition-colors">
                          {item.title}
                        </h2>
                      </div>

                      <div className="space-y-1.5 pt-1">
                        <div className="text-xs sm:text-sm font-extrabold text-brand-primary">
                          {item.shortPrice}
                        </div>
                        <div className="flex items-start gap-1 text-[10px] sm:text-[11px] font-medium text-emerald-700 leading-tight">
                          <ShieldCheck className="w-3 h-3 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>Since 1996 · Free measurement</span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Action Buttons */}
                  <div className="px-2.5 pb-2.5 sm:px-3.5 sm:pb-3.5 pt-0 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-2 py-2 text-[11px] font-bold transition-colors min-h-[38px]"
                    >
                      <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={formatTelHref(businessSettings.phone)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-brand-border bg-slate-50 hover:bg-slate-100 text-brand-primary px-2 py-2 text-[11px] font-bold transition-colors min-h-[38px]"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-secondary shrink-0" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Short Estimate Disclaimer */}
        <p className="mt-8 text-center text-[11px] text-brand-muted leading-relaxed max-w-3xl mx-auto">
          *All prices shown are estimate guides only for standard sizes and finishes. Final written quotation is given after free site measurement in Rajahmundry. Tap any item for full details, options, and size inquiry.
        </p>
      </section>
    </div>
  );
}
