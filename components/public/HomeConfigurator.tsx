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
import { ProductFamily } from '@/features/configurator/types';
import { projectsList } from '@/lib/data/business';
import { cn } from '@/lib/utils';

type CategoryKey = 'windows' | 'doors' | 'mesh';

const CATEGORIES: {
  id: CategoryKey;
  label: string;
  image: string;
  tileBg: string;
  preset: {
    family: ProductFamily;
    typeId: string;
    meshId?: string;
  };
}[] = [
  {
    id: 'windows',
    label: 'Windows',
    image: '/images/cutout-window.png',
    tileBg: 'bg-brand-tile-window',
    preset: { family: 'upvc', typeId: 'sliding_window', meshId: 'none' },
  },
  {
    id: 'doors',
    label: 'Doors',
    image: '/images/cutout-door.png',
    tileBg: 'bg-brand-tile-door',
    preset: { family: 'upvc', typeId: 'sliding_door', meshId: 'none' },
  },
  {
    id: 'mesh',
    label: 'Mosquito mesh',
    image: '/images/cutout-mesh.png',
    tileBg: 'bg-brand-tile-mesh',
    preset: { family: 'upvc', typeId: 'sliding_window', meshId: 'pleated_mesh' },
  },
];

// Representative gallery visuals (labelled "Design ideas" honestly until real job photos exist).
const GALLERY_ITEMS = [
  {
    id: projectsList[0].id,
    title: 'uPVC Sliding Windows',
    subtitle: 'Illustrative design · Custom sizes in Rajahmundry',
    image: '/images/cat-upvc.jpg',
    href: '/catalogue/upvc-sliding-window',
  },
  {
    id: projectsList[3].id,
    title: 'Aluminium Sliding Doors',
    subtitle: 'Illustrative design · Slim bronze & dark frames',
    image: '/images/cat-aluminium.jpg',
    href: '/catalogue/aluminium-balcony-door',
  },
  {
    id: projectsList[5].id,
    title: 'Pleated Mosquito Mesh',
    subtitle: 'Illustrative design · Folding insect screens',
    image: '/images/cat-mesh.jpg',
    href: '/catalogue/pleated-sliding-mesh',
  },
];

export default function HomeConfigurator() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);
  const [presetKey, setPresetKey] = useState(0);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [openRequestId, setOpenRequestId] = useState(0);

  // Lightbox state for the gallery
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastGalleryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const estimateSectionRef = useRef<HTMLDivElement | null>(null);

  const activeCategory = selectedCategory
    ? CATEGORIES.find((c) => c.id === selectedCategory)
    : undefined;

  // Smooth-scroll to the configurator whenever it is explicitly opened
  useEffect(() => {
    if (!isEstimatorOpen || openRequestId === 0) return;
    const frame = requestAnimationFrame(() => {
      estimateSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
    return () => cancelAnimationFrame(frame);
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
          i === null ? null : (i + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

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
              <div className="space-y-1">
                <h2 className="font-sans font-extrabold text-brand-primary tracking-[-0.025em] leading-[1.15] text-[25px] sm:text-[29px] lg:text-[38px]">
                  Get a price estimate
                </h2>
                <p className="text-sm sm:text-base text-brand-muted max-w-2xl">
                  Configure uPVC or Aluminium systems, pick series, total area (sq.ft), glass, colour and mesh, then send your estimate on WhatsApp.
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
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-sans font-extrabold text-brand-primary tracking-[-0.025em] leading-[1.15] text-[26px] sm:text-[29px] lg:text-[34px]">
            Design ideas
          </h2>
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-1 text-[16px] lg:text-[17px] font-semibold text-brand-bronze border-b border-brand-bronze pb-0.5 hover:text-brand-primary hover:border-brand-primary transition-colors whitespace-nowrap"
          >
            <span>View all</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 2 columns on mobile, 3 equal columns on wide screens */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                lastGalleryTriggerRef.current = e.currentTarget;
                setLightboxIndex(idx);
              }}
              aria-label={`View ${item.title} design idea`}
              className={cn(
                'group relative overflow-hidden rounded-[14px] lg:rounded-[16px] bg-slate-100 aspect-[16/10] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary',
                idx === 2 && 'hidden lg:block'
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={`${item.title} — illustrative design`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        <p className="text-[12px] text-slate-500">
          Illustrative design references shown. Actual completed site photos are shared during consultation.
        </p>
      </div>

      {/* Accessible Lightbox Viewer */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_ITEMS[lightboxIndex].title}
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
                src={GALLERY_ITEMS[lightboxIndex].image}
                alt={GALLERY_ITEMS[lightboxIndex].title}
                className="h-full w-full object-cover"
              />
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
                    (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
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
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 text-brand-primary shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-brand-primary">
                  {GALLERY_ITEMS[lightboxIndex].title}
                </h3>
                <p className="text-sm text-slate-600">
                  {GALLERY_ITEMS[lightboxIndex].subtitle}
                </p>
              </div>
              <Link
                href={GALLERY_ITEMS[lightboxIndex].href}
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
