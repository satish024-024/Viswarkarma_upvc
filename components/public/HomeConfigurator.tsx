"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Calculator,
  Check,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { businessSettings, projectsList } from '@/lib/data/business';
import {
  productTypes,
  productSeries,
  meshOptions,
} from '@/features/configurator/config/data';
import { calculatePrice } from '@/features/configurator/lib/estimator';
import { cn, formatINR, formatTelHref, formatWhatsAppHref } from '@/lib/utils';

type CategoryKey = 'windows' | 'doors' | 'mesh';

interface EstimatorProductOption {
  key: string;
  category: CategoryKey;
  label: string;
  sublabel: string;
  kind: 'frame' | 'mesh';
  typeId?: string;
  meshId?: string;
  baseRate: number;
}

const CATEGORIES: {
  id: CategoryKey;
  label: string;
  selectPlaceholder: string;
  image: string;
  tileBg: string;
}[] = [
  {
    id: 'windows',
    label: 'Windows',
    selectPlaceholder: 'Select window',
    image: '/images/cutout-window.png',
    tileBg: 'bg-brand-tile-window',
  },
  {
    id: 'doors',
    label: 'Doors',
    selectPlaceholder: 'Select door',
    image: '/images/cutout-door.png',
    tileBg: 'bg-brand-tile-door',
  },
  {
    id: 'mesh',
    label: 'Mosquito mesh',
    selectPlaceholder: 'Select mosquito mesh',
    image: '/images/cutout-mesh.png',
    tileBg: 'bg-brand-tile-mesh',
  },
];

// Build single source of truth from existing verified configurator rates.
const PRODUCT_OPTIONS: EstimatorProductOption[] = [
  ...productTypes
    .filter((t) =>
      ['sliding_window', 'casement_window', 'fixed_window', 'alu_sliding_window', 'alu_casement_window', 'alu_fixed_window'].includes(
        t.id
      )
    )
    .map((t) => ({
      key: `frame:${t.id}`,
      category: 'windows' as CategoryKey,
      label: t.family === 'upvc' && !t.name.toLowerCase().includes('upvc') ? `uPVC ${t.name}` : t.name,
      sublabel: `Est. ₹${t.basePricePerSqFt} / sq.ft base`,
      kind: 'frame' as const,
      typeId: t.id,
      baseRate: t.basePricePerSqFt,
    })),
  ...productTypes
    .filter((t) =>
      ['sliding_door', 'openable_door', 'alu_sliding_door', 'alu_openable_door'].includes(
        t.id
      )
    )
    .map((t) => ({
      key: `frame:${t.id}`,
      category: 'doors' as CategoryKey,
      label: t.family === 'upvc' && !t.name.toLowerCase().includes('upvc') ? `uPVC ${t.name}` : t.name,
      sublabel: `Est. ₹${t.basePricePerSqFt} / sq.ft base`,
      kind: 'frame' as const,
      typeId: t.id,
      baseRate: t.basePricePerSqFt,
    })),
  ...meshOptions
    .filter((m) => m.id !== 'none')
    .map((m) => ({
      key: `mesh:${m.id}`,
      category: 'mesh' as CategoryKey,
      label: m.name,
      sublabel: `Est. ₹${m.priceModifierPerSqFt} / sq.ft add-on`,
      kind: 'mesh' as const,
      meshId: m.id,
      baseRate: m.priceModifierPerSqFt,
    })),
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

interface EstimateResult {
  option: EstimatorProductOption;
  width: number;
  height: number;
  areaSqFt: number;
  minTotal: number;
  maxTotal: number;
  installationPrice: number;
  materialTotal: number;
  seriesName?: string;
}

export default function HomeConfigurator() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);
  const [selectedProductKey, setSelectedProductKey] = useState<string>('');
  const [widthInput, setWidthInput] = useState<string>('');
  const [heightInput, setHeightInput] = useState<string>('');
  const [errors, setErrors] = useState<{
    product?: string;
    width?: string;
    height?: string;
  }>({});
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Lightbox state for the gallery
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastGalleryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const estimateHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const resultCardRef = useRef<HTMLDivElement | null>(null);

  const visibleProducts = useMemo(() => {
    if (!selectedCategory) return PRODUCT_OPTIONS;
    return PRODUCT_OPTIONS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const selectedProduct = useMemo(
    () => PRODUCT_OPTIONS.find((p) => p.key === selectedProductKey) ?? null,
    [selectedProductKey]
  );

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

  const handleCategorySelect = (category: CategoryKey) => {
    setSelectedCategory(category);
    setResult(null);
    setErrors((prev) => ({ ...prev, product: undefined }));

    // Synchronize product selection: if the current product belongs to a different
    // category, clear it rather than silently picking the lowest rate.
    const current = PRODUCT_OPTIONS.find((p) => p.key === selectedProductKey);
    if (current && current.category !== category) {
      setSelectedProductKey('');
    }

    // On mobile, scroll the estimate heading gently into view without opening keyboard.
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        estimateHeadingRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }
  };

  const handleProductSelect = (key: string) => {
    setSelectedProductKey(key);
    setResult(null);
    setErrors((prev) => ({ ...prev, product: undefined }));

    const match = PRODUCT_OPTIONS.find((p) => p.key === key);
    if (match) {
      setSelectedCategory(match.category);
    }

    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        estimateHeadingRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }
  };

  const handleReset = () => {
    setSelectedCategory(null);
    setSelectedProductKey('');
    setWidthInput('');
    setHeightInput('');
    setErrors({});
    setResult(null);
  };

  const activeStep: 1 | 2 | 3 = !selectedCategory
    ? 1
    : !selectedProduct
      ? 2
      : 3;

  const parseStrictPositiveDecimal = (raw: string): number | null => {
    const trimmed = raw.trim();
    if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) return null;
    const num = Number(trimmed);
    if (!Number.isFinite(num) || num <= 0 || num > 50) return null;
    return num;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: typeof errors = {};
    if (!selectedProduct) {
      nextErrors.product = 'Please select a product.';
    }

    const width = parseStrictPositiveDecimal(widthInput);
    if (width === null) {
      nextErrors.width = 'Enter a width between 0.5 and 50 ft (e.g. 4.5).';
    } else if (width < 0.5) {
      nextErrors.width = 'Width must be at least 0.5 ft.';
    }

    const height = parseStrictPositiveDecimal(heightInput);
    if (height === null) {
      nextErrors.height = 'Enter a height between 0.5 and 50 ft (e.g. 5).';
    } else if (height < 0.5) {
      nextErrors.height = 'Height must be at least 0.5 ft.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !selectedProduct || width === null || height === null) {
      setResult(null);
      return;
    }

    setIsSubmitting(true);
    try {
      const areaSqFt = width * height;

      if (selectedProduct.kind === 'frame' && selectedProduct.typeId) {
        const typeObj = productTypes.find((t) => t.id === selectedProduct.typeId);
        const defaultSeriesId = typeObj?.supportedSeries[0] ?? '60mm_series';
        const seriesObj = productSeries.find((s) => s.id === defaultSeriesId);

        const breakdown = calculatePrice({
          family: typeObj?.family ?? 'upvc',
          typeId: selectedProduct.typeId,
          seriesId: defaultSeriesId,
          width,
          height,
          colorId: 'white',
          glassId: 'single_5mm_clear',
          meshId: 'none',
          hardwareId: 'standard',
          unitsCount: 1,
          installationRequired: true,
          customerName: '',
          customerPhone: '',
          customerCity: 'Rajahmundry',
          preferredCallbackTime: 'morning',
        });

        setResult({
          option: selectedProduct,
          width,
          height,
          areaSqFt: breakdown.areaSqFt,
          materialTotal: breakdown.subtotal,
          installationPrice: breakdown.installationPrice,
          minTotal: breakdown.estimatedMinTotal,
          maxTotal: breakdown.estimatedMaxTotal,
          seriesName: seriesObj?.name,
        });
      } else {
        // Mesh add-on screen rate from existing verified meshOptions (no fabricated rates)
        const materialTotal = Math.round(selectedProduct.baseRate * areaSqFt);
        const maxTotal = Math.round(materialTotal * 1.15);
        setResult({
          option: selectedProduct,
          width,
          height,
          areaSqFt,
          materialTotal,
          installationPrice: 0,
          minTotal: materialTotal,
          maxTotal,
        });
      }

      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        requestAnimationFrame(() => {
          resultCardRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildEstimateWhatsAppHref = (res: EstimateResult) => {
    const lines = [
      'Hello Viswakarma, I would like a site visit and written quote.',
      `Product: ${res.option.label}${res.seriesName ? ` (${res.seriesName})` : ''}`,
      `Size: ${res.width} ft (W) × ${res.height} ft (H) (${res.areaSqFt.toFixed(1)} sq.ft)`,
      `Indicative estimate: ${formatINR(res.minTotal)} – ${formatINR(res.maxTotal)}`,
      'Final quote after site measurement in Rajahmundry.',
    ];
    return formatWhatsAppHref(businessSettings.whatsapp, lines.join('\n'));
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
      {/* Main 55 / 45 Split Grid on Desktop, Stacked Flow on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-5 lg:gap-12 xl:gap-14 items-start">
        {/* LEFT COLUMN: Category Selector (+ Mobile-only Compact Banner) */}
        <div className="min-w-0 space-y-4 lg:space-y-6">
          <h2 className="font-sans font-extrabold text-brand-primary tracking-[-0.025em] leading-[1.15] text-[25px] sm:text-[29px] lg:text-[38px]">
            What do you need?
          </h2>

          {/* Three equal tactile category buttons with cutouts rising above soft tinted bases */}
          <div
            role="group"
            aria-label="Product categories"
            className="grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:gap-5 pt-3 lg:pt-4"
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
                    <div className="pointer-events-none -mt-3 sm:-mt-4 lg:-mt-5 mb-1.5 sm:mb-2 w-full h-[78px] sm:h-[98px] lg:h-[144px] flex items-end justify-center px-0.5">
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

          {/* Desktop Explore link */}
          <div className="hidden lg:block pt-1">
            <Link
              href="/catalogue"
              className="inline-flex items-center gap-2 text-[17px] font-semibold text-brand-bronze border-b border-brand-bronze pb-1 hover:text-brand-primary hover:border-brand-primary transition-colors"
            >
              <span>Explore all designs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: Step-by-step Price Estimator (no native select) */}
        <div
          id="estimate"
          className="min-w-0 scroll-mt-[90px] space-y-3.5 lg:space-y-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              ref={estimateHeadingRef}
              className="font-sans font-extrabold text-brand-primary tracking-[-0.025em] leading-[1.15] text-[25px] sm:text-[29px] lg:text-[38px] scroll-mt-[20px]"
            >
              Get a price estimate
            </h2>
            {(selectedCategory || selectedProduct || result) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-muted hover:text-brand-primary cursor-pointer min-h-[36px] px-1"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Start over</span>
              </button>
            )}
          </div>

          {/* Clean 3-step indicator */}
          <nav aria-label="Estimator steps" className="grid grid-cols-3 gap-2">
            {[
              { step: 1 as const, label: 'Category' },
              { step: 2 as const, label: 'Product' },
              { step: 3 as const, label: 'Size' },
            ].map(({ step, label }) => {
              const isCurrent = activeStep === step && !result;
              const isDone =
                step === 1
                  ? Boolean(selectedCategory)
                  : step === 2
                    ? Boolean(selectedProduct)
                    : Boolean(result);
              const isClickable =
                step === 1 ||
                (step === 2 && Boolean(selectedCategory)) ||
                (step === 3 && Boolean(selectedProduct));

              return (
                <button
                  key={step}
                  type="button"
                  disabled={!isClickable}
                  onClick={() => {
                    if (step === 1) {
                      setSelectedCategory(null);
                      setSelectedProductKey('');
                      setResult(null);
                      setErrors({});
                    } else if (step === 2 && selectedCategory) {
                      setSelectedProductKey('');
                      setResult(null);
                      setErrors((prev) => ({ ...prev, product: undefined }));
                    } else if (step === 3 && selectedProduct) {
                      setResult(null);
                    }
                  }}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'flex items-center justify-center gap-1.5 rounded-full border px-2.5 py-2 text-[12.5px] font-bold transition-colors min-h-[40px]',
                    isCurrent
                      ? 'border-brand-primary bg-brand-primary text-white'
                      : isDone
                        ? 'border-brand-primary/30 bg-brand-light text-brand-primary hover:border-brand-primary cursor-pointer'
                        : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-extrabold shrink-0',
                      isCurrent
                        ? 'bg-white text-brand-primary'
                        : isDone
                          ? 'bg-brand-primary text-white'
                          : 'bg-slate-200 text-slate-500'
                    )}
                  >
                    {isDone && !isCurrent ? (
                      <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                    ) : (
                      step
                    )}
                  </span>
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Configurator Card */}
          <div className="rounded-[16px] border border-brand-border bg-white p-4 sm:p-5 shadow-xs space-y-4">
            {/* STEP 1: Pick Category */}
            {activeStep === 1 && (
              <div className="space-y-3">
                <p className="text-[14px] font-semibold text-brand-primary">
                  Step 1 · Choose a category to see options &amp; rates
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategorySelect(cat.id)}
                      className={cn(
                        'min-h-[54px] rounded-[12px] border border-brand-border px-4 py-3 text-[15px] font-bold text-brand-primary transition-all cursor-pointer active:scale-[0.985] flex items-center justify-between sm:justify-center gap-2',
                        cat.tileBg,
                        'hover:ring-2 hover:ring-brand-primary/40'
                      )}
                    >
                      <span>{cat.label}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 sm:hidden" aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <p className="text-[12.5px] text-brand-muted">
                  Indicative estimate in 3 quick taps. Final quote after free site measurement.
                </p>
              </div>
            )}

            {/* STEP 2: Pick Product (tappable cards with price, only selected category) */}
            {activeStep === 2 && selectedCategory && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-bold text-brand-primary">
                    Step 2 · Pick a{' '}
                    {selectedCategory === 'windows'
                      ? 'window'
                      : selectedCategory === 'doors'
                        ? 'door'
                        : 'mosquito mesh'}{' '}
                    type
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory(null);
                      setSelectedProductKey('');
                      setResult(null);
                    }}
                    className="text-[12.5px] font-semibold text-brand-bronze hover:text-brand-primary underline underline-offset-4 min-h-[36px] px-1 cursor-pointer shrink-0"
                  >
                    Change
                  </button>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Product options"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  {visibleProducts.map((item) => {
                    const isSelected = selectedProductKey === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleProductSelect(item.key)}
                        className={cn(
                          'group relative flex flex-col justify-between text-left rounded-[12px] border p-3.5 min-h-[76px] transition-all duration-150 cursor-pointer active:scale-[0.985]',
                          isSelected
                            ? 'border-brand-primary bg-brand-light ring-1 ring-brand-primary'
                            : 'border-brand-border bg-white hover:border-brand-primary/50 hover:bg-brand-light/50'
                        )}
                      >
                        <div className="flex items-start justify-between gap-2 w-full">
                          <span className="text-[14.5px] font-bold text-brand-primary leading-snug">
                            {item.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              'mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0 border transition-colors',
                              isSelected
                                ? 'border-brand-primary bg-brand-primary text-white'
                                : 'border-slate-300 bg-white group-hover:border-brand-primary/50'
                            )}
                          >
                            {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                        </div>
                        <span className="mt-2 inline-flex items-baseline gap-1 text-[13.5px] font-extrabold text-brand-bronze">
                          <span>₹{item.baseRate} / sq.ft</span>
                          <span className="text-[11.5px] font-medium text-brand-muted">
                            {item.kind === 'mesh' ? 'add-on' : 'base'}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {errors.product && (
                  <p
                    id="est-product-error"
                    className="flex items-center gap-1.5 text-[13px] font-medium text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.product}</span>
                  </p>
                )}
              </div>
            )}

            {/* STEP 3: Enter Size & Calculate */}
            {activeStep === 3 && selectedProduct && (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Compact selected product summary bar */}
                <div className="flex items-center justify-between gap-3 rounded-[12px] border border-brand-primary/15 bg-brand-light px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold uppercase tracking-wider text-brand-bronze">
                      {CATEGORIES.find((c) => c.id === selectedProduct.category)?.label}
                    </p>
                    <p className="text-[14.5px] font-bold text-brand-primary truncate">
                      {selectedProduct.label}
                    </p>
                    <p className="text-[12.5px] font-semibold text-brand-muted">
                      ₹{selectedProduct.baseRate} / sq.ft{' '}
                      {selectedProduct.kind === 'mesh' ? 'add-on' : 'base'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProductKey('');
                      setResult(null);
                      setErrors((prev) => ({ ...prev, product: undefined }));
                    }}
                    className="shrink-0 min-h-[40px] px-3 rounded-lg border border-brand-border bg-white text-[13px] font-bold text-brand-primary hover:bg-slate-50 cursor-pointer"
                  >
                    Change
                  </button>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[14px] font-bold text-brand-primary">
                    Step 3 · Enter width &amp; height (in feet)
                  </p>

                  {/* Width (ft) and Height (ft) side by side */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="est-width"
                        className={cn(
                          'block rounded-[12px] border bg-white px-3.5 py-2.5 transition-colors focus-within:border-brand-primary focus-within:ring-1 focus-within:ring-brand-primary',
                          errors.width
                            ? 'border-red-600'
                            : 'border-slate-300 hover:border-brand-primary/60'
                        )}
                      >
                        <span className="block text-[13px] font-semibold text-brand-primary leading-tight">
                          Width (ft)
                        </span>
                        <input
                          id="est-width"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          placeholder="e.g. 4"
                          value={widthInput}
                          aria-invalid={Boolean(errors.width)}
                          aria-describedby={errors.width ? 'est-width-error' : 'est-unit-help'}
                          onChange={(e) => {
                            setWidthInput(e.target.value);
                            setResult(null);
                            if (errors.width) {
                              setErrors((prev) => ({ ...prev, width: undefined }));
                            }
                          }}
                          className="mt-0.5 w-full bg-transparent text-[18px] font-semibold text-brand-primary placeholder:text-slate-400 focus:outline-none min-h-[30px]"
                        />
                      </label>
                      {errors.width && (
                        <p id="est-width-error" className="mt-1 text-[12px] font-medium text-red-700">
                          {errors.width}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="est-height"
                        className={cn(
                          'block rounded-[12px] border bg-white px-3.5 py-2.5 transition-colors focus-within:border-brand-primary focus-within:ring-1 focus-within:ring-brand-primary',
                          errors.height
                            ? 'border-red-600'
                            : 'border-slate-300 hover:border-brand-primary/60'
                        )}
                      >
                        <span className="block text-[13px] font-semibold text-brand-primary leading-tight">
                          Height (ft)
                        </span>
                        <input
                          id="est-height"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          placeholder="e.g. 5"
                          value={heightInput}
                          aria-invalid={Boolean(errors.height)}
                          aria-describedby={errors.height ? 'est-height-error' : 'est-unit-help'}
                          onChange={(e) => {
                            setHeightInput(e.target.value);
                            setResult(null);
                            if (errors.height) {
                              setErrors((prev) => ({ ...prev, height: undefined }));
                            }
                          }}
                          className="mt-0.5 w-full bg-transparent text-[18px] font-semibold text-brand-primary placeholder:text-slate-400 focus:outline-none min-h-[30px]"
                        />
                      </label>
                      {errors.height && (
                        <p id="est-height-error" className="mt-1 text-[12px] font-medium text-red-700">
                          {errors.height}
                        </p>
                      )}
                    </div>
                  </div>

                  <p id="est-unit-help" className="text-[12.5px] text-slate-600">
                    Tip: 4 ft 6 in = 4.5 ft. Final quote after free site measurement.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[54px] inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-brand-primary hover:bg-brand-primary-hover active:scale-[0.99] text-white text-[17.5px] font-bold transition-all duration-150 cursor-pointer disabled:opacity-60"
                >
                  <Calculator className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>Calculate price</span>
                </button>
              </form>
            )}

            {/* Live-announced result region */}
            <div ref={resultCardRef} aria-live="polite" role="status" className="scroll-mt-[20px]">
              {result && (
                <div className="rounded-[14px] border border-brand-primary/20 bg-brand-light p-4 sm:p-5 space-y-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-[12px] font-bold uppercase tracking-wider text-brand-bronze">
                        Indicative estimate
                      </p>
                      <p className="text-[24px] sm:text-[28px] font-extrabold text-brand-primary leading-tight tracking-tight">
                        {formatINR(result.minTotal)} – {formatINR(result.maxTotal)}
                      </p>
                    </div>
                    <span className="text-[13px] font-semibold text-slate-700">
                      {result.width} &times; {result.height} ft ({result.areaSqFt.toFixed(1)} sq.ft)
                    </span>
                  </div>

                  <p className="text-[13px] text-brand-primary/90 leading-relaxed">
                    <strong>{result.option.label}</strong>
                    {result.option.kind === 'frame' ? (
                      <>
                        {result.seriesName ? ` (${result.seriesName})` : ''} &middot; classic
                        white frame, 5mm clear glass, standard lock &amp; installation (
                        {formatINR(result.installationPrice)}, min ₹1,500/unit). Excludes
                        laminated finishes, toughened/DGU glass &amp; site scaffolding.
                      </>
                    ) : (
                      <>
                        {' '}
                        &middot; indicative screen add-on rate only. Final quote depends on
                        existing window or door frame compatibility.
                      </>
                    )}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <a
                      href={buildEstimateWhatsAppHref(result)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[50px] px-4 rounded-[11px] bg-emerald-600 hover:bg-emerald-700 text-white text-[14.5px] font-bold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp site visit</span>
                    </a>
                    <a
                      href={formatTelHref(businessSettings.phone)}
                      className="inline-flex items-center justify-center gap-2 min-h-[50px] px-4 rounded-[11px] border border-brand-primary/25 bg-white hover:bg-slate-50 text-brand-primary text-[14.5px] font-bold transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 shrink-0 text-brand-bronze" aria-hidden="true" />
                      <span>Call now</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[13px]">
                    <Link
                      href="/quote"
                      className="font-semibold text-brand-bronze hover:text-brand-primary underline underline-offset-4"
                    >
                      Customize glass &amp; finish
                    </Link>
                    <span className="text-slate-500">
                      Since 1996 · Rajahmundry
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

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
