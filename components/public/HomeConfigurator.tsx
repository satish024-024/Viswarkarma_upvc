"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  ArrowRight,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Calculator,
} from 'lucide-react';
import Configurator from '@/features/configurator/components/Configurator';
import { ProductCategory, ProductFamily } from '@/features/configurator/types';
import { catalogueItems, type CatalogueCategory } from '@/lib/catalogue';
import { cn } from '@/lib/utils';

type CategoryKey = 'windows' | 'doors' | 'mesh';

const CATEGORIES: {
  id: CategoryKey;
  label: string;
  image: string;
  tileBg: string;
  preset: {
    family: ProductFamily;
    category: ProductCategory;
    typeId: string;
    meshId?: string;
  };
}[] = [
  {
    id: 'windows',
    label: 'Windows',
    image: '/images/cutout-window.png',
    tileBg: 'bg-brand-tile-window',
    preset: { family: 'upvc', category: 'windows', typeId: 'upvc-sliding-window', meshId: 'none' },
  },
  {
    id: 'doors',
    label: 'Doors',
    image: '/images/cutout-door.png',
    tileBg: 'bg-brand-tile-door',
    preset: { family: 'upvc', category: 'doors', typeId: 'upvc-sliding-door', meshId: 'none' },
  },
  {
    id: 'mesh',
    label: 'Mosquito mesh',
    image: '/images/cutout-mesh.png',
    tileBg: 'bg-brand-tile-mesh',
    preset: { family: 'upvc', category: 'mesh', typeId: 'pleated-retractable-mesh', meshId: 'none' },
  },
];

const GALLERY_FILTER_CHIPS: CatalogueCategory[] = [
  'All',
  'uPVC Windows',
  'uPVC Doors',
  'Aluminium',
  'Mesh',
  'Glass',
];

// Curated 12+ illustrative design ideas across every category with lower-mid Rajahmundry estimates.
const GALLERY_FEATURED_IDS = [
  'upvc-sliding-window',
  'upvc-3track-mesh-slider',
  'upvc-tilt-turn-window',
  'upvc-georgian-bar-window',
  'upvc-corner-window',
  'upvc-floor-to-ceiling-fixed',
  'upvc-slide-fold-door',
  'upvc-french-door',
  'upvc-main-entrance-panel',
  'upvc-bathroom-ventilator',
  'aluminium-sliding-window',
  'aluminium-balcony-door',
  'fixed-fiberglass-mesh',
  'velcro-magnetic-mesh',
  'sliding-framed-mesh',
  'openable-hinged-mesh',
  'pleated-retractable-mesh',
  'roller-retractable-mesh',
  'ss304-security-mesh-door',
  'aluminium-mesh',
  'polyester-pleated-mesh',
  'glass-shower-partition',
  'glass-railing',
];

const GALLERY_ITEMS = GALLERY_FEATURED_IDS.map((id) =>
  catalogueItems.find((c) => c.id === id)
).filter((item): item is NonNullable<typeof item> => Boolean(item));

export default function HomeConfigurator() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);
  const [presetKey, setPresetKey] = useState(0);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [openRequestId, setOpenRequestId] = useState(0);

  // Gallery filter & lightbox state
  const [galleryFilter, setGalleryFilter] = useState<CatalogueCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastGalleryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const estimateSectionRef = useRef<HTMLDivElement | null>(null);

  const filteredGalleryItems =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const activeCategory = selectedCategory
    ? CATEGORIES.find((c) => c.id === selectedCategory)
    : undefined;

  // Smooth-scroll to the configurator whenever it is explicitly opened
  useEffect(() => {
    if (!isEstimatorOpen || openRequestId === 0) return;
    let innerFrame = 0;
    const scrollToEstimator = () => {
      const el = estimateSectionRef.current;
      if (!el) return;
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    };
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(scrollToEstimator);
    });
    const timer = window.setTimeout(scrollToEstimator, 180);
    return () => {
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
      window.clearTimeout(timer);
    };
  }, [isEstimatorOpen, openRequestId]);

  // Lightbox keyboard handling
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        lastGalleryTriggerRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % filteredGalleryItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + filteredGalleryItems.length) % filteredGalleryItems.length
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredGalleryItems.length]);

  const handleOpenEstimator = () => {
    setIsEstimatorOpen(true);
    setOpenRequestId((n) => n + 1);
  };

  const handleCategorySelect = (category: CategoryKey) => {
    setSelectedCategory(category);
    setPresetKey((k) => k + 1);
    setIsEstimatorOpen(true);
    setOpenRequestId((n) => n + 1);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    lastGalleryTriggerRef.current?.focus();
  };

  return (
    <section
      id="products"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[5%] pt-4 pb-8 lg:pt-12 lg:pb-14 scroll-mt-[78px]"
    >
      {/* Top Category Selector Row (+ Mobile-only Compact Banner) */}
      <div className="space-y-4 lg:space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-sans font-extrabold text-brand-primary tracking-[-0.025em] leading-[1.15] text-[25px] sm:text-[29px] lg:text-[38px]">
            What do you need?
          </h2>
          <Link
            href="/catalogue"
            className="hidden lg:inline-flex items-center gap-2 text-[17px] font-semibold text-brand-bronze border-b border-brand-bronze pb-1 hover:text-brand-primary hover:border-brand-primary transition-colors"
          >
            <span>Explore all designs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Three equal tactile category buttons with cutouts rising above soft tinted bases */}
        <div
          role="group"
          aria-label="Product categories"
          className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:gap-6 pt-3 lg:pt-4 max-w-4xl"
        >
          {CATEGORIES.map((cat) => {
            const selected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleCategorySelect(cat.id)}
                className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary rounded-[18px] cursor-pointer text-center active:scale-[0.985] transition-transform duration-150 min-w-0"
              >
                {/* Soft tinted base card with cutout rising cleanly above the top edge */}
                <div
                  className={cn(
                    'relative w-full rounded-[15px] lg:rounded-[18px] px-1.5 sm:px-2.5 pb-2.5 sm:pb-3.5 transition-all duration-150 flex flex-col items-center justify-end',
                    cat.tileBg,
                    selected
                      ? 'ring-2 ring-brand-primary shadow-sm'
                      : 'ring-1 ring-transparent hover:ring-brand-primary/25'
                  )}
                >
                  {/* Check indicator when selected */}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 right-1.5 z-20 inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-primary text-white shadow-xs"
                    >
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                  )}

                  {/* Product cutout rising above base edge, never overlapping the label */}
                  <div className="pointer-events-none -mt-3 sm:-mt-4 lg:-mt-5 mb-1.5 sm:mb-2 w-full h-[78px] sm:h-[98px] lg:h-[136px] flex items-end justify-center px-0.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.image}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_6px_10px_rgba(11,37,65,0.14)] transition-transform duration-150 group-hover:-translate-y-0.5"
                    />
                  </div>

                  {/* Consistent baseline label height (allows wrapping on narrow phones) */}
                  <span className="relative z-10 flex items-center justify-center min-h-[2.3em] sm:min-h-[1.4em] text-[12.5px] sm:text-[15px] lg:text-[18px] font-bold text-brand-primary leading-[1.15]">
                    {cat.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Prominent Get Price Estimate CTA Card (navy + gold, right after category tiles) */}
        <div className="max-w-4xl">
          <button
            type="button"
            onClick={handleOpenEstimator}
            aria-expanded={isEstimatorOpen}
            aria-controls="estimate"
            className="group w-full rounded-[16px] lg:rounded-[20px] bg-brand-primary border-2 border-brand-hero-gold/80 px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left shadow-[0_10px_28px_rgba(11,37,65,0.18)] hover:bg-brand-primary-hover active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <span
                aria-hidden="true"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-brand-hero-gold text-brand-primary flex items-center justify-center shrink-0 shadow-xs"
              >
                <Calculator className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.25} />
              </span>
              <div className="min-w-0">
                <span className="block font-sans font-extrabold text-white text-[18px] sm:text-[21px] lg:text-[23px] leading-tight tracking-[-0.015em]">
                  Get Price Estimate
                </span>
                <span className="block text-[12.5px] sm:text-[14px] text-brand-hero-action/95 mt-0.5 leading-snug">
                  Enter your total sq.ft for an instant uPVC &amp; Aluminium guide
                </span>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-brand-hero-gold text-brand-primary shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
            >
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </span>
          </button>
        </div>

        {/* Mobile-only Compact Static Banner (skipped on desktop after the full hero) */}
        <div className="lg:hidden relative overflow-hidden rounded-[15px] bg-brand-primary w-full h-[112px] sm:h-[132px]">
          {/* Glazed door photo on the right */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/cat-upvc.jpg"
            alt="White glazed sliding doors opening to a green garden"
            className="absolute inset-0 h-full w-full object-cover object-[78%_55%]"
          />
          {/* Navy left-to-transparent gradient protecting text */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(11,37,65,0.98) 0%, rgba(11,37,65,0.94) 38%, rgba(11,37,65,0.45) 56%, rgba(11,37,65,0.0) 76%)',
            }}
          />
          <div className="relative z-10 h-full flex flex-col justify-center px-5 py-3 max-w-[66%]">
            <p className="font-serif text-white leading-[1.1] text-[22px] sm:text-[26px]">
              <span className="block font-normal">Made for</span>
              <span className="block italic font-normal text-brand-ivory">
                your home.
              </span>
            </p>
            <Link
              href="/catalogue"
              className="mt-2 inline-flex items-center gap-1.5 w-fit text-[13.5px] font-medium text-white border-b border-white/80 pb-0.5 hover:text-brand-hero-gold hover:border-brand-hero-gold transition-colors"
            >
              <span>Explore designs</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full 6-Step Configurator Section (hidden until customer opens it) */}
      {isEstimatorOpen && (
        <>
          <hr className="my-7 lg:my-10 border-slate-200" />
          <div
            id="estimate"
            ref={estimateSectionRef}
            className="scroll-mt-[84px] space-y-4 lg:space-y-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1.5">
                {activeCategory && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary text-brand-hero-action px-3 py-1 text-[11px] font-bold tracking-wide">
                    <Check className="w-3.5 h-3.5 text-brand-hero-gold" strokeWidth={3} aria-hidden="true" />
                    {activeCategory.id === 'mesh'
                      ? 'Mosquito mesh selected — 9 styles ready below'
                      : `${activeCategory.label} selected — choose your style below`}
                  </span>
                )}
                <h2 className="font-sans font-extrabold text-brand-primary tracking-[-0.025em] leading-[1.15] text-[25px] sm:text-[29px] lg:text-[38px]">
                  Get a price estimate
                </h2>
                <p className="text-sm sm:text-base text-brand-muted max-w-2xl">
                  Configure uPVC, Aluminium or Mosquito Mesh systems, pick series, total area (sq.ft), glass, colour and mesh, then send your estimate on WhatsApp.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href="/quote"
                  className="text-sm font-semibold text-brand-bronze border-b border-brand-bronze pb-0.5 hover:text-brand-primary hover:border-brand-primary transition-colors whitespace-nowrap"
                >
                  Open full-page estimator
                </Link>
                <button
                  type="button"
                  onClick={() => setIsEstimatorOpen(false)}
                  aria-label="Hide price estimator"
                  className="inline-flex items-center gap-1 min-h-[38px] px-3 rounded-lg border border-brand-border bg-white text-xs font-bold text-brand-primary hover:bg-brand-light transition-colors cursor-pointer whitespace-nowrap"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  Hide
                </button>
              </div>
            </div>

            <Configurator
              key={presetKey}
              embedded
              initialFamily={activeCategory?.preset.family}
              initialCategory={activeCategory?.preset.category}
              initialTypeId={activeCategory?.preset.typeId}
              initialMeshId={activeCategory?.preset.meshId}
            />
          </div>
        </>
      )}

      {/* Subtle Horizontal Divider */}
      <hr className="my-7 lg:my-10 border-slate-200" />

      {/* Gallery Section — accurately titled "Design ideas" because assets are illustrative visuals */}
      <div id="designs" className="scroll-mt-[96px] space-y-4 lg:space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 className="font-sans font-extrabold text-brand-primary tracking-[-0.025em] leading-[1.15] text-[26px] sm:text-[29px] lg:text-[34px]">
              Design ideas
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-1">
              {GALLERY_ITEMS.length} curated designs · Estimate prices only* · Final quote after site measurement
            </p>
          </div>
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-1 text-[16px] lg:text-[17px] font-semibold text-brand-bronze border-b border-brand-bronze pb-0.5 hover:text-brand-primary hover:border-brand-primary transition-colors whitespace-nowrap"
          >
            <span>View all ({catalogueItems.length})</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Filter Chips */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Filter design ideas by category"
        >
          {GALLERY_FILTER_CHIPS.map((chip) => {
            const active = galleryFilter === chip;
            return (
              <button
                key={chip}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setGalleryFilter(chip);
                  setLightboxIndex(null);
                }}
                className={cn(
                  'shrink-0 inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors cursor-pointer min-h-[36px]',
                  active
                    ? 'bg-brand-primary text-white border-brand-primary shadow-xs'
                    : 'bg-slate-50 text-brand-primary border-brand-border hover:bg-slate-100'
                )}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* 2 columns on mobile, 3 on tablet, 4 on wide desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {filteredGalleryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                lastGalleryTriggerRef.current = e.currentTarget;
                setLightboxIndex(idx);
              }}
              aria-label={`View ${item.title} design idea`}
              className="group relative overflow-hidden rounded-[14px] lg:rounded-[16px] bg-white border border-brand-border text-left cursor-pointer shadow-xs hover:shadow-md transition-shadow flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`${item.title} — example photo`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-1.5 right-1.5 rounded bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700 border border-brand-border">
                  Example Photo
                </span>
              </div>
              <div className="p-2.5 sm:p-3 space-y-0.5">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-brand-secondary">
                  {item.category}
                </span>
                <span className="block text-xs sm:text-sm font-bold text-brand-primary leading-snug line-clamp-1 group-hover:text-brand-secondary transition-colors">
                  {item.title}
                </span>
                <span className="block text-[11px] sm:text-xs font-extrabold text-brand-primary/90">
                  {item.shortPrice}
                </span>
              </div>
            </button>
          ))}
        </div>

        <p className="text-[12px] text-slate-500">
          *Example design references shown with estimate guide rates for Rajahmundry. Actual completed site photos and final written quotation are shared after free site measurement.
        </p>
      </div>

      {/* Accessible Lightbox Viewer */}
      {lightboxIndex !== null && filteredGalleryItems[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={filteredGalleryItems[lightboxIndex].title}
          className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={filteredGalleryItems[lightboxIndex].image}
                alt={filteredGalleryItems[lightboxIndex].title}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 right-3 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                Example Photo
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image viewer"
                className="absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 text-brand-primary shadow-md hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredGalleryItems.length) %
                      filteredGalleryItems.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 text-brand-primary shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex + 1) % filteredGalleryItems.length
                  )
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 text-brand-primary shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary block">
                  {filteredGalleryItems[lightboxIndex].category}
                </span>
                <h3 className="text-lg font-bold text-brand-primary">
                  {filteredGalleryItems[lightboxIndex].title}
                </h3>
                <p className="text-sm font-semibold text-brand-primary/90">
                  {filteredGalleryItems[lightboxIndex].shortPrice}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    · Final quote after measurement
                  </span>
                </p>
              </div>
              <Link
                href={`/catalogue/${filteredGalleryItems[lightboxIndex].id}`}
                onClick={closeLightbox}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-brand-primary text-white text-sm font-bold hover:bg-brand-primary-hover"
              >
                View details <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
