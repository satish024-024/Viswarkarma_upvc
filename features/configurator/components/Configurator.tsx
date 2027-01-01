"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  Send,
  Sparkles,
  AlertCircle,
  Shield,
  Scale,
  Phone,
  Check,
  RotateCcw,
  AppWindow,
  DoorOpen,
  Grid3X3,
  Layers,
} from 'lucide-react';
import { ConfiguratorState, ProductCategory, ProductFamily, ProductType } from '../types';
import {
  TYPE_CATEGORIES,
  productTypes,
  productSeries,
  colorOptions,
  glassOptions,
  meshOptions,
  hardwareOptions,
} from '../config/data';
import { calculatePrice } from '../lib/estimator';
import { generateWhatsAppLink } from '../lib/whatsapp';
import { businessSettings } from '@/lib/data/business';
import { cn, formatINR, formatTelHref } from '@/lib/utils';

export interface ConfiguratorProps {
  initialFamily?: ProductFamily;
  initialCategory?: ProductCategory;
  initialTypeId?: string;
  initialMeshId?: string;
  embedded?: boolean;
}

const STEPS = [
  { id: 1, name: 'Material, Type & Design', short: 'Design' },
  { id: 2, name: 'Profile Series', short: 'Series' },
  { id: 3, name: 'Total Area (sq.ft)', short: 'Area' },
  { id: 4, name: 'Glass, Colour & Mesh', short: 'Options' },
  { id: 5, name: 'Contact Details', short: 'Contact' },
  { id: 6, name: 'Estimate Quote', short: 'Quote' },
];

const LEGACY_TYPE_ALIASES: Record<string, string> = {
  sliding_window: 'upvc-sliding-window',
  three_track_mesh_window: 'upvc-3track-mesh-slider',
  casement_window: 'upvc-casement-window',
  tilt_turn_window: 'upvc-tilt-turn-window',
  top_hung_window: 'upvc-top-hung-window',
  ventilator_window: 'upvc-bathroom-ventilator',
  fixed_window: 'upvc-fixed-window',
  sliding_door: 'upvc-sliding-door',
  openable_door: 'upvc-french-door',
  slide_fold_door: 'upvc-slide-fold-door',
  lift_slide_door: 'upvc-lift-slide-door',
  alu_sliding_window: 'aluminium-sliding-window',
  alu_casement_window: 'aluminium-casement-window',
  alu_slim_system: 'aluminium-slim-window',
  alu_fixed_window: 'office-partitions',
  alu_sliding_door: 'aluminium-balcony-door',
  alu_folding_door: 'aluminium-folding-door',
  alu_openable_door: 'aluminium-balcony-door',
  'pleated-sliding-mesh': 'pleated-retractable-mesh',
};

const CATEGORY_ICONS: Record<ProductCategory, React.ComponentType<{ className?: string }>> = {
  windows: AppWindow,
  doors: DoorOpen,
  mesh: Grid3X3,
  glass: Layers,
};

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  windows: 'Windows',
  doors: 'Doors',
  mesh: 'Mesh',
  glass: 'Glass',
};

function getDesignsForSelection(family: ProductFamily, category: ProductCategory): ProductType[] {
  if (category === 'mesh' || category === 'glass') {
    return productTypes.filter((t) => t.category === category);
  }
  return productTypes.filter(
    (t) => !t.universalFamily && t.family === family && t.category === category
  );
}

function getRateBadgeLabel(type: ProductType): string {
  if (type.pricingMode === 'quote_only') return 'Quote on survey';
  if (type.pricingMode === 'per_unit') return `₹${type.basePricePerSqFt.toLocaleString('en-IN')}/unit`;
  return `₹${type.basePricePerSqFt.toLocaleString('en-IN')}/sq.ft`;
}

const formatSqFt = (value: number) => {
  if (!Number.isFinite(value) || value <= 0) return '0';
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
};

export default function Configurator({
  initialFamily,
  initialCategory,
  initialTypeId,
  initialMeshId,
  embedded = false,
}: ConfiguratorProps) {
  // Set up initial state with dynamic resolution to prevent empty strings on first render
  const [state, setState] = useState<ConfiguratorState>(() => {
    const resolvedId = initialTypeId
      ? LEGACY_TYPE_ALIASES[initialTypeId] || initialTypeId
      : undefined;
    const matchedType = resolvedId
      ? productTypes.find((t) => t.id === resolvedId)
      : undefined;
    const category: ProductCategory =
      initialCategory || matchedType?.category || 'windows';
    const family: ProductFamily =
      initialFamily ||
      (matchedType && !matchedType.universalFamily ? matchedType.family : 'upvc');
    const filteredTypes = getDesignsForSelection(family, category);
    const defaultTypeObj =
      (matchedType && filteredTypes.some((t) => t.id === matchedType.id)
        ? matchedType
        : filteredTypes[0]) || productTypes[0];
    const defaultSeries = defaultTypeObj?.supportedSeries[0] || '';
    const isPerUnit = defaultTypeObj?.pricingMode === 'per_unit';

    return {
      family,
      category,
      typeId: defaultTypeObj.id,
      seriesId: defaultSeries,
      totalAreaSqFt: isPerUnit ? 1 : 20,
      colorId: 'white',
      glassId: 'single_5mm_clear',
      meshId: category === 'mesh' ? 'none' : initialMeshId || 'none',
      hardwareId: 'standard',
      installationRequired: true,
      customerName: '',
      customerPhone: '',
      customerCity: '',
      preferredCallbackTime: 'morning',
    };
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');

  const filteredTypes = getDesignsForSelection(state.family, state.category);
  const selectedTypeObj =
    productTypes.find((t) => t.id === state.typeId) || filteredTypes[0] || productTypes[0];
  const filteredSeries = productSeries.filter((s) =>
    selectedTypeObj?.supportedSeries.includes(s.id)
  );

  const selectedColorObj =
    colorOptions.find((c) => c.id === state.colorId) || colorOptions[0];
  const selectedSeriesObj =
    filteredSeries.find((s) => s.id === state.seriesId) || filteredSeries[0];
  const selectedGlassObj =
    glassOptions.find((g) => g.id === state.glassId) || glassOptions[0];
  const selectedMeshObj =
    meshOptions.find((m) => m.id === state.meshId) || meshOptions[0];
  const selectedHardwareObj =
    hardwareOptions.find((h) => h.id === state.hardwareId) || hardwareOptions[0];

  const isPerUnit = selectedTypeObj.pricingMode === 'per_unit';
  const isQuoteOnly = selectedTypeObj.pricingMode === 'quote_only';
  const isMeshDesign = selectedTypeObj.category === 'mesh';

  const priceBreakdown = calculatePrice({
    ...state,
    typeId: state.typeId || selectedTypeObj?.id || '',
    seriesId: state.seriesId || selectedSeriesObj?.id || '',
  });

  const handleMaterialChange = (newFamily: ProductFamily) => {
    setError('');
    setState((prev) => {
      if (prev.category === 'mesh' || prev.category === 'glass') {
        return { ...prev, family: newFamily };
      }
      const nextDesigns = getDesignsForSelection(newFamily, prev.category);
      const nextType = nextDesigns[0] || productTypes[0];
      const nextSeries = nextType.supportedSeries[0] || '';
      const nextArea =
        nextType.pricingMode === 'per_unit'
          ? prev.totalAreaSqFt > 10 || prev.totalAreaSqFt < 1
            ? 1
            : Math.round(prev.totalAreaSqFt)
          : prev.totalAreaSqFt < 5
            ? 20
            : prev.totalAreaSqFt;
      return {
        ...prev,
        family: newFamily,
        typeId: nextType.id,
        seriesId: nextSeries,
        totalAreaSqFt: nextArea,
      };
    });
  };

  const handleCategoryChange = (newCategory: ProductCategory) => {
    setError('');
    setState((prev) => {
      const nextDesigns = getDesignsForSelection(prev.family, newCategory);
      const nextType = nextDesigns[0] || productTypes[0];
      const nextSeries = nextType.supportedSeries[0] || '';
      const wasPerUnit = selectedTypeObj.pricingMode === 'per_unit';
      const willBePerUnit = nextType.pricingMode === 'per_unit';
      const nextArea = willBePerUnit
        ? 1
        : wasPerUnit || prev.totalAreaSqFt < 1
          ? 20
          : prev.totalAreaSqFt;
      return {
        ...prev,
        category: newCategory,
        typeId: nextType.id,
        seriesId: nextSeries,
        totalAreaSqFt: nextArea,
        meshId: newCategory === 'mesh' ? 'none' : prev.meshId,
      };
    });
  };

  const handleDesignChange = (type: ProductType) => {
    setError('');
    setState((prev) => {
      const wasPerUnit = selectedTypeObj.pricingMode === 'per_unit';
      const willBePerUnit = type.pricingMode === 'per_unit';
      const nextArea = willBePerUnit
        ? wasPerUnit && prev.totalAreaSqFt >= 1
          ? Math.round(prev.totalAreaSqFt)
          : 1
        : wasPerUnit || prev.totalAreaSqFt < 1
          ? 20
          : prev.totalAreaSqFt;
      return {
        ...prev,
        typeId: type.id,
        seriesId: type.supportedSeries.includes(prev.seriesId)
          ? prev.seriesId
          : type.supportedSeries[0] || '',
        totalAreaSqFt: nextArea,
        meshId: type.category === 'mesh' ? 'none' : prev.meshId,
      };
    });
  };

  const handleNext = () => {
    setError('');
    if (currentStep === 1 && !state.typeId) {
      setError('Please select a design.');
      return;
    }
    if (
      currentStep === 2 &&
      (!state.seriesId || !selectedTypeObj?.supportedSeries.includes(state.seriesId))
    ) {
      setError('Please select a compatible profile series.');
      return;
    }
    if (currentStep === 3) {
      if (isPerUnit) {
        if (
          !Number.isFinite(state.totalAreaSqFt) ||
          state.totalAreaSqFt < 1 ||
          state.totalAreaSqFt > 100
        ) {
          setError('Please enter a valid number of doors between 1 and 100.');
          return;
        }
      } else if (
        !isQuoteOnly &&
        (!Number.isFinite(state.totalAreaSqFt) ||
          state.totalAreaSqFt < 1 ||
          state.totalAreaSqFt > 10000)
      ) {
        setError('Please enter a valid total area between 1 and 10,000 sq.ft.');
        return;
      }
    }
    if (currentStep === 5) {
      const phoneDigits = state.customerPhone.replace(/\D/g, '');
      if (!state.customerName.trim()) {
        setError('Please enter your name.');
        return;
      }
      if (phoneDigits.length < 10 || phoneDigits.length > 13) {
        setError('Please enter a valid 10-digit phone number.');
        return;
      }
      if (!state.customerCity.trim()) {
        setError('Please enter your city/area.');
        return;
      }
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setError('');
    setCurrentStep((prev) => prev - 1);
  };

  const handleStepJump = (targetStep: number) => {
    if (targetStep < currentStep) {
      setError('');
      setCurrentStep(targetStep);
    }
  };

  const whatsappHref = generateWhatsAppLink(
    {
      ...state,
      typeId: state.typeId || selectedTypeObj?.id || '',
      seriesId: state.seriesId || selectedSeriesObj?.id || '',
    },
    priceBreakdown
  );

  // Helper to render representative SVG schematic for selected opening style
  const renderSVGBlueprint = () => {
    const isDoor = state.typeId.includes('door');
    const isSliding =
      state.typeId.includes('sliding') || state.typeId.includes('slider');
    const showMeshOverlay =
      state.meshId !== 'none' ||
      isMeshDesign ||
      state.typeId === 'upvc-3track-mesh-slider';

    const canvasW = isDoor ? 156 : 210;
    const canvasH = isDoor ? 220 : 176;

    const frameColorHex = selectedColorObj.hex;
    const frameBorderColor = state.colorId === 'white' ? '#94a3b8' : '#1e293b';

    return (
      <svg
        width={canvasW}
        height={canvasH}
        viewBox="0 0 100 100"
        className="transition-all duration-300 drop-shadow-md max-w-full"
        aria-label={`Illustrative schematic preview of ${selectedTypeObj?.name || 'window'}`}
      >
        {/* Outer Brick/Aperture bounds */}
        <rect
          x="0"
          y="0"
          width="100"
          height="100"
          fill="#f8fafc"
          stroke="#d9e1ea"
          strokeWidth="2"
          strokeDasharray="3,3"
          rx="4"
        />

        {/* Silicon weather seal gap */}
        <rect x="2" y="2" width="96" height="96" fill="none" stroke="#cbd5e1" strokeWidth="1" />

        {/* Window/Door Outer Frame */}
        <rect
          x="4"
          y="4"
          width="92"
          height="92"
          fill="none"
          stroke={frameColorHex}
          strokeWidth="6"
          className="transition-colors duration-300"
        />
        <rect
          x="7"
          y="7"
          width="86"
          height="86"
          fill="none"
          stroke={frameBorderColor}
          strokeWidth="0.5"
        />

        {/* Inner layout panels */}
        {isDoor ? (
          isSliding ? (
            <>
              <line x1="50" y1="4" x2="50" y2="96" stroke={frameColorHex} strokeWidth="4" />
              <line x1="50" y1="4" x2="50" y2="96" stroke={frameBorderColor} strokeWidth="0.5" />
              <rect x="8" y="8" width="40" height="84" fill="#eaf6ff" opacity="0.7" />
              <rect x="52" y="8" width="40" height="84" fill="#eaf6ff" opacity="0.7" />
              <path
                d="M18 50 L28 50 M24 46 L28 50 L24 54"
                stroke="#0b2541"
                strokeWidth="1.5"
                fill="none"
              />
              <rect x="44" y="46" width="2" height="8" fill="#64748b" rx="0.5" />
            </>
          ) : (
            <>
              <rect x="8" y="8" width="84" height="84" fill="#eaf6ff" opacity="0.7" />
              <circle cx="8" cy="20" r="1.5" fill="#475569" />
              <circle cx="8" cy="50" r="1.5" fill="#475569" />
              <circle cx="8" cy="80" r="1.5" fill="#475569" />
              <path
                d="M8 8 L92 50 L8 92"
                stroke="#94a3b8"
                strokeWidth="0.75"
                strokeDasharray="2,2"
                fill="none"
              />
              <rect x="86" y="46" width="3" height="8" fill="#64748b" rx="0.5" />
            </>
          )
        ) : isSliding ? (
          <>
            <line x1="50" y1="4" x2="50" y2="96" stroke={frameColorHex} strokeWidth="4" />
            <line x1="50" y1="4" x2="50" y2="96" stroke={frameBorderColor} strokeWidth="0.5" />
            <rect x="8" y="8" width="40" height="84" fill="#eaf6ff" opacity="0.7" />
            <rect x="52" y="8" width="40" height="84" fill="#eaf6ff" opacity="0.7" />
            <path
              d="M18 50 L28 50 M24 46 L28 50 L24 54"
              stroke="#0b2541"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M82 50 L72 50 M76 46 L72 50 L76 54"
              stroke="#0b2541"
              strokeWidth="1.5"
              fill="none"
            />
            <rect x="45" y="46" width="2" height="8" fill="#64748b" rx="0.5" />
          </>
        ) : state.typeId.includes('fixed') ? (
          <>
            <rect x="8" y="8" width="84" height="84" fill="#eaf6ff" opacity="0.7" />
            <line x1="8" y1="8" x2="92" y2="92" stroke="#cbd5e1" strokeWidth="0.25" />
            <line x1="92" y1="8" x2="8" y2="92" stroke="#cbd5e1" strokeWidth="0.25" />
          </>
        ) : (
          <>
            <rect x="8" y="8" width="84" height="84" fill="#eaf6ff" opacity="0.7" />
            <path
              d="M8 8 L50 92 L92 8"
              stroke="#94a3b8"
              strokeWidth="0.75"
              strokeDasharray="2,2"
              fill="none"
            />
            <rect x="88" y="47" width="2" height="6" fill="#64748b" rx="0.5" />
          </>
        )}

        {/* Mosquito mesh pattern overlay if selected or mesh design */}
        {showMeshOverlay && (
          <pattern id="meshGrid" width="4" height="4" patternUnits="userSpaceOnUse">
            <path
              d="M 4 0 L 0 0 0 4"
              fill="none"
              stroke="#475569"
              strokeWidth="0.15"
              opacity="0.35"
            />
          </pattern>
        )}
        {showMeshOverlay && (
          <rect x="8" y="8" width="84" height="84" fill="url(#meshGrid)" pointerEvents="none" />
        )}
      </svg>
    );
  };

  return (
    <div
      className={cn(
        'w-full font-sans',
        embedded ? 'max-w-full' : 'max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8'
      )}
    >
      {/* Standalone page header (hidden when embedded on homepage) */}
      {!embedded && (
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-ivory border border-brand-hero-gold/60 text-brand-bronze mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-secondary" />
            Standard Size Estimator
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-brand-primary">
            Design Your Custom Window &amp; Door
          </h1>
          <p className="mt-2 text-base text-brand-muted max-w-2xl mx-auto">
            Configure uPVC or Aluminium systems, choose dimensions and specifications, and receive a guided estimate directly over WhatsApp.
          </p>
        </div>
      )}

      {/* Desktop 6-step progress indicator */}
      <nav
        aria-label="Configurator steps"
        className="relative mb-7 hidden md:block rounded-2xl border border-brand-border bg-brand-ivory/70 px-6 py-4"
      >
        <div className="relative">
          <div className="absolute top-5 left-6 right-6 h-0.5 bg-brand-border z-0" />
          <div
            className="absolute top-5 left-6 h-0.5 bg-brand-secondary transition-all duration-300 z-0"
            style={{
              width: `calc(${((currentStep - 1) / (STEPS.length - 1)) * 100}% - ${
                currentStep === 1 ? 0 : 0
              }px)`,
              maxWidth: 'calc(100% - 3rem)',
            }}
          />
          <div className="flex justify-between items-start relative z-10">
            {STEPS.map((step) => {
              const isActive = step.id === currentStep;
              const isCompleted = step.id < currentStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={!isCompleted}
                  onClick={() => handleStepJump(step.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={cn(
                    'flex flex-col items-center group min-w-[84px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary rounded-lg',
                    isCompleted ? 'cursor-pointer' : 'cursor-default'
                  )}
                >
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm border-2 transition-all duration-200',
                      isActive
                        ? 'bg-brand-primary text-white border-brand-primary ring-4 ring-brand-hero-gold/40 shadow-sm'
                        : isCompleted
                          ? 'bg-brand-secondary text-white border-brand-secondary group-hover:bg-brand-secondary-hover'
                          : 'bg-white text-brand-muted border-brand-border'
                    )}
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4" strokeWidth={3} />
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={cn(
                      'mt-2 text-xs font-bold text-center leading-tight',
                      isActive
                        ? 'text-brand-primary'
                        : isCompleted
                          ? 'text-brand-bronze'
                          : 'text-brand-muted'
                    )}
                  >
                    {step.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile compact step indicator */}
      <div className="md:hidden rounded-2xl border border-brand-border bg-brand-ivory px-4 py-3 mb-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-primary text-white text-xs font-extrabold shrink-0">
              {currentStep}
            </span>
            <span className="text-sm font-extrabold text-brand-primary truncate">
              {STEPS[currentStep - 1].name}
            </span>
          </div>
          <span className="text-xs font-bold text-brand-bronze shrink-0 tabular-nums">
            Step {currentStep} of {STEPS.length}
          </span>
        </div>
        <div
          className="grid grid-cols-6 gap-1.5"
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-label="Configurator progress"
        >
          {STEPS.map((step) => (
            <button
              key={step.id}
              type="button"
              disabled={step.id >= currentStep}
              onClick={() => handleStepJump(step.id)}
              aria-label={`Go to step ${step.id}: ${step.name}`}
              className={cn(
                'h-2 rounded-full transition-colors',
                step.id < currentStep
                  ? 'bg-brand-secondary cursor-pointer'
                  : step.id === currentStep
                    ? 'bg-brand-primary'
                    : 'bg-brand-border'
              )}
            />
          ))}
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
        {/* Left column: Controls wizard */}
        <div className="lg:col-span-8 min-w-0 flex flex-col">
          <div className="rounded-2xl border border-brand-border bg-white shadow-xs overflow-hidden">
            <div className="p-4 sm:p-6 lg:p-8">
              {error && (
                <div
                  role="alert"
                  className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium flex items-start gap-2.5"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
                  <span>{error}</span>
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.18 }}
                  className="min-h-[280px]"
                >
                  {/* STEP 1: MATERIAL -> TYPE -> DESIGN */}
                  {currentStep === 1 && (
                    <div className="space-y-6 sm:space-y-7">
                      {/* 1. FIRST: Select Material (big cards) */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <p className="text-xs sm:text-[13px] font-extrabold text-brand-bronze uppercase tracking-wider">
                            1. Choose Material
                          </p>
                          <span className="text-[11px] font-semibold text-brand-muted">
                            Required
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:gap-4" role="group" aria-label="Choose material">
                          {(
                            [
                              {
                                id: 'upvc' as ProductFamily,
                                title: 'uPVC',
                                subtitle: 'Thermal, sound & monsoon sealing',
                                image: '/images/cat-upvc.jpg',
                              },
                              {
                                id: 'aluminium' as ProductFamily,
                                title: 'Aluminium',
                                subtitle: 'Slim frames for wide glass views',
                                image: '/images/cat-aluminium.jpg',
                              },
                            ] as const
                          ).map((mat) => {
                            const active = state.family === mat.id;
                            return (
                              <button
                                key={mat.id}
                                type="button"
                                onClick={() => handleMaterialChange(mat.id)}
                                aria-pressed={active}
                                className={cn(
                                  'group relative overflow-hidden rounded-2xl border-2 text-left transition-all duration-150 cursor-pointer active:scale-[0.985] flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 p-3 sm:p-4 min-h-[104px] sm:min-h-[112px]',
                                  active
                                    ? 'border-brand-primary bg-brand-ivory ring-2 ring-brand-hero-gold/60 shadow-sm'
                                    : 'border-brand-border hover:border-brand-secondary/70 bg-white'
                                )}
                              >
                                <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-brand-light shrink-0 border border-brand-border/60">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={mat.image}
                                    alt=""
                                    aria-hidden="true"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 pr-5 sm:pr-6">
                                  <span className="block font-extrabold text-[17px] sm:text-[21px] text-brand-primary leading-tight">
                                    {mat.title}
                                  </span>
                                  <span className="block text-[11.5px] sm:text-[13px] text-brand-muted mt-0.5 sm:mt-1 leading-snug">
                                    {mat.subtitle}
                                  </span>
                                </div>
                                {active && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-6 h-6 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-xs"
                                  >
                                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 2. THEN: Select Type (Windows / Doors / Mesh / Glass) */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <p className="text-xs sm:text-[13px] font-extrabold text-brand-bronze uppercase tracking-wider">
                            2. Choose Type
                          </p>
                          {(state.category === 'mesh' || state.category === 'glass') && (
                            <span className="text-[11px] font-semibold text-brand-secondary">
                              Works with both uPVC &amp; Aluminium
                            </span>
                          )}
                        </div>
                        <div
                          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3"
                          role="group"
                          aria-label="Choose product type"
                        >
                          {TYPE_CATEGORIES.map((cat) => {
                            const Icon = CATEGORY_ICONS[cat.id];
                            const active = state.category === cat.id;
                            const count = getDesignsForSelection(state.family, cat.id).length;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => handleCategoryChange(cat.id)}
                                className={cn(
                                  'relative min-h-[68px] sm:min-h-[82px] px-3 py-3 rounded-2xl border-2 text-left sm:text-center transition-all duration-150 cursor-pointer active:scale-[0.985] flex sm:flex-col items-center sm:justify-center gap-2.5 sm:gap-1',
                                  active
                                    ? 'border-brand-primary bg-brand-primary text-white shadow-sm'
                                    : 'border-brand-border bg-white text-brand-primary hover:border-brand-secondary/70 hover:bg-brand-ivory/40'
                                )}
                              >
                                <Icon
                                  className={cn(
                                    'w-5 h-5 shrink-0',
                                    active ? 'text-brand-hero-gold' : 'text-brand-secondary'
                                  )}
                                />
                                <div className="min-w-0">
                                  <span className="block font-extrabold text-[14px] sm:text-[15px] leading-tight">
                                    {cat.label}
                                  </span>
                                  <span
                                    className={cn(
                                      'block text-[11px] font-semibold mt-0.5 tabular-nums',
                                      active ? 'text-brand-hero-action/90' : 'text-brand-muted'
                                    )}
                                  >
                                    {count} {count === 1 ? 'design' : 'designs'}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 3. THEN: Filtered Design / Style Image Cards */}
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                          <p className="text-xs sm:text-[13px] font-extrabold text-brand-bronze uppercase tracking-wider">
                            3. Choose Design
                          </p>
                          <span className="text-[11.5px] font-semibold text-brand-muted">
                            {state.category === 'mesh' || state.category === 'glass'
                              ? `${CATEGORY_LABELS[state.category]} · ${filteredTypes.length} ${
                                  filteredTypes.length === 1 ? 'design' : 'designs'
                                }`
                              : `${state.family === 'upvc' ? 'uPVC' : 'Aluminium'} ${
                                  CATEGORY_LABELS[state.category]
                                } · ${filteredTypes.length} ${
                                  filteredTypes.length === 1 ? 'design' : 'designs'
                                }`}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-3.5">
                          {filteredTypes.map((type) => {
                            const isSelected = state.typeId === type.id;
                            const imgSrc = type.image || '/images/cat-upvc.jpg';
                            const isContain = type.imageFit === 'contain';
                            return (
                              <button
                                key={type.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => handleDesignChange(type)}
                                className={cn(
                                  'group relative overflow-hidden rounded-2xl border-2 text-left transition-all duration-150 cursor-pointer flex flex-col active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary',
                                  isSelected
                                    ? 'border-brand-primary bg-brand-ivory ring-2 ring-brand-hero-gold/60 shadow-sm'
                                    : 'border-brand-border hover:border-brand-secondary/70 bg-white'
                                )}
                              >
                                <div
                                  className={cn(
                                    'relative w-full aspect-[4/3] overflow-hidden',
                                    isContain ? 'bg-white' : 'bg-brand-light'
                                  )}
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={imgSrc}
                                    alt={type.name}
                                    loading="lazy"
                                    className={cn(
                                      'w-full h-full transition-transform duration-300 group-hover:scale-[1.03]',
                                      isContain ? 'object-contain p-2' : 'object-cover'
                                    )}
                                  />
                                  {isSelected && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-brand-primary text-white shadow-sm flex items-center justify-center"
                                    >
                                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                    </span>
                                  )}
                                  <span className="absolute bottom-2 left-2 rounded-full bg-brand-primary/92 text-brand-hero-action px-2 py-0.5 text-[10.5px] font-bold backdrop-blur-xs tabular-nums">
                                    {getRateBadgeLabel(type)}
                                  </span>
                                </div>
                                <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between gap-1">
                                  <span className="font-extrabold text-[12.5px] sm:text-[13.5px] text-brand-primary leading-snug line-clamp-2">
                                    {type.name}
                                  </span>
                                  <span className="text-[10.5px] sm:text-[11px] font-semibold text-brand-bronze leading-tight tabular-nums">
                                    {type.priceRangeLabel}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        <p className="mt-3 text-[11px] text-brand-muted">
                          *All 37 catalogue designs (incl. 9 mosquito mesh types) shown with lower-mid India 2026 estimate rates. Final written quote after free site measurement.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: PROFILE SERIES */}
                  {currentStep === 2 && (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider mb-1">
                          Select Frame Profile Series
                        </p>
                        <p className="text-xs sm:text-sm text-brand-muted">
                          Heavier frame widths have extra hollow chambers inside the material, providing superior sound barriers and frame stability.
                        </p>
                      </div>
                      <div className="space-y-3">
                        {filteredSeries.map((series) => {
                          const isSelected = state.seriesId === series.id;
                          return (
                            <button
                              key={series.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() =>
                                setState((prev) => ({
                                  ...prev,
                                  seriesId: series.id,
                                }))
                              }
                              className={cn(
                                'w-full min-h-[76px] p-4 rounded-2xl border-2 text-left transition-all duration-150 cursor-pointer flex items-start justify-between gap-3 active:scale-[0.99]',
                                isSelected
                                  ? 'border-brand-primary bg-brand-ivory ring-1 ring-brand-hero-gold/60'
                                  : 'border-brand-border hover:border-brand-secondary/70 bg-white'
                              )}
                            >
                              <div className="space-y-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-extrabold text-[15px] text-brand-primary">
                                    {series.name}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white border border-brand-hero-gold/70 text-brand-bronze">
                                    {series.thickness}
                                  </span>
                                  <span className="text-xs font-bold text-brand-secondary tabular-nums">
                                    {isPerUnit || isQuoteOnly
                                      ? 'Confirmed on survey'
                                      : series.priceModifierPerSqFt === 0
                                        ? 'Base Rate'
                                        : `+${formatINR(series.priceModifierPerSqFt)}/sq.ft`}
                                  </span>
                                </div>
                                <p className="text-xs text-brand-muted leading-relaxed">
                                  {series.description}
                                </p>
                              </div>
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors',
                                  isSelected
                                    ? 'border-brand-primary bg-brand-primary text-white'
                                    : 'border-slate-300 bg-white'
                                )}
                              >
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 3: TOTAL AREA OR UNIT COUNT */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div>
                        <p className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider mb-1">
                          {isPerUnit
                            ? 'Enter Number of Doors'
                            : isQuoteOnly
                              ? 'Approximate Area (Optional)'
                              : 'Enter Total Area (sq.ft)'}
                        </p>
                        <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                          {isPerUnit
                            ? 'This door is priced per unit. Tell us how many doors you need — exact opening size is verified at our free site visit.'
                            : isQuoteOnly
                              ? 'Facade & elevation glass is quoted after a site survey depending on height, scaffolding and glass spec. Enter an approximate area if known.'
                              : 'Add up all your windows or doors together. Exact sizes will be measured during our free site visit in Rajahmundry.'}
                        </p>
                      </div>

                      <div className="rounded-2xl border-2 border-brand-border bg-brand-ivory/60 p-4 sm:p-5 space-y-3">
                        <label
                          htmlFor="cfg-total-area"
                          className="text-sm font-extrabold text-brand-primary block"
                        >
                          {isPerUnit ? 'Quantity (door units)' : 'Total area (sq.ft)'}
                        </label>
                        <div className="relative">
                          <input
                            id="cfg-total-area"
                            type="number"
                            inputMode={isPerUnit ? 'numeric' : 'decimal'}
                            min={isQuoteOnly ? '0' : '1'}
                            max={isPerUnit ? '100' : '10000'}
                            step={isPerUnit ? '1' : 'any'}
                            placeholder={isPerUnit ? 'e.g. 2' : 'e.g. 20'}
                            value={state.totalAreaSqFt === 0 ? '' : state.totalAreaSqFt}
                            onChange={(e) => {
                              const raw = e.target.value;
                              if (raw === '') {
                                setState((prev) => ({ ...prev, totalAreaSqFt: 0 }));
                                return;
                              }
                              const parsed = isPerUnit ? parseInt(raw, 10) : parseFloat(raw);
                              if (Number.isFinite(parsed)) {
                                setState((prev) => ({
                                  ...prev,
                                  totalAreaSqFt: Math.max(0, parsed),
                                }));
                              }
                            }}
                            className="flex h-14 w-full rounded-xl border-2 border-brand-border bg-white pl-4 pr-16 text-xl font-extrabold text-brand-primary placeholder:text-brand-muted-light focus:border-brand-primary focus:outline-none tabular-nums"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-bold text-brand-bronze"
                          >
                            {isPerUnit ? 'units' : 'sq.ft'}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-brand-muted leading-relaxed">
                          {isPerUnit ? (
                            <>
                              Example: <span className="font-bold text-brand-primary">1 bathroom + 1 utility door = 2 units</span>.
                            </>
                          ) : (
                            <>
                              Example: a <span className="font-bold text-brand-primary">4 × 5 ft window = 20 sq.ft</span>. Add all windows together (e.g., 3 windows of 20 sq.ft = 60 sq.ft).
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: MATERIALS */}
                  {currentStep === 4 && (
                    <div className="space-y-6">
                      {/* Frame Color */}
                      <div>
                        <p className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider mb-3">
                          1. Profile Frame Color
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {colorOptions.map((color) => {
                            const isSelected = state.colorId === color.id;
                            return (
                              <button
                                key={color.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() =>
                                  setState((prev) => ({
                                    ...prev,
                                    colorId: color.id,
                                  }))
                                }
                                className={cn(
                                  'relative min-h-[104px] p-3 rounded-2xl border-2 text-center transition-all duration-150 cursor-pointer flex flex-col items-center justify-center active:scale-[0.985]',
                                  isSelected
                                    ? 'border-brand-primary bg-brand-ivory ring-1 ring-brand-hero-gold/60'
                                    : 'border-brand-border bg-white hover:border-brand-secondary/70'
                                )}
                              >
                                {isSelected && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute top-2 right-2 w-4.5 h-4.5 rounded-full bg-brand-primary text-white flex items-center justify-center"
                                  >
                                    <Check className="w-2.5 h-2.5" strokeWidth={3} />
                                  </span>
                                )}
                                <div
                                  className="w-9 h-9 rounded-full border-2 border-brand-border shadow-xs mb-2"
                                  style={{ backgroundColor: color.hex }}
                                />
                                <span className="text-xs font-extrabold text-brand-primary leading-tight">
                                  {color.name}
                                </span>
                                <span className="text-[11px] font-bold text-brand-bronze mt-1 tabular-nums">
                                  {color.priceMultiplier === 1.0
                                    ? 'Base Rate'
                                    : `+${Math.round(
                                        (color.priceMultiplier - 1) * 100
                                      )}%`}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Glass Selection */}
                      <div>
                        <label
                          htmlFor="cfg-glass"
                          className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider block mb-2"
                        >
                          2. Glazing / Glass Option
                        </label>
                        <div className="relative">
                          <select
                            id="cfg-glass"
                            value={state.glassId}
                            onChange={(e) =>
                              setState((prev) => ({
                                ...prev,
                                glassId: e.target.value,
                              }))
                            }
                            className="flex h-12 w-full rounded-xl border-2 border-brand-border bg-white px-4 pr-10 text-sm font-semibold text-brand-primary focus:border-brand-primary focus:outline-none appearance-none cursor-pointer"
                          >
                            {glassOptions.map((g) => (
                              <option key={g.id} value={g.id}>
                                {g.name}
                                {g.priceModifierPerSqFt > 0
                                  ? ` (+₹${g.priceModifierPerSqFt}/sq.ft)`
                                  : ''}
                              </option>
                            ))}
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-brand-muted">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* Mesh Selection */}
                      <div>
                        <label
                          htmlFor="cfg-mesh"
                          className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider block mb-2"
                        >
                          3. Integrated Mosquito Mesh Screen
                        </label>
                        {isMeshDesign ? (
                          <div className="rounded-xl border border-brand-hero-gold/60 bg-brand-ivory/70 px-4 py-3 text-xs font-semibold text-brand-primary">
                            Mosquito mesh is already included in your selected design ({selectedTypeObj.name} · {selectedTypeObj.priceRangeLabel}). Fiberglass, aluminium, polyester, and SS304 material grades are confirmed during free site measurement.
                          </div>
                        ) : (
                        <div className="relative">
                          <select
                            id="cfg-mesh"
                            value={state.meshId}
                            onChange={(e) =>
                              setState((prev) => ({
                                ...prev,
                                meshId: e.target.value,
                              }))
                            }
                            className="flex h-12 w-full rounded-xl border-2 border-brand-border bg-white px-4 pr-10 text-sm font-semibold text-brand-primary focus:border-brand-primary focus:outline-none appearance-none cursor-pointer"
                          >
                            {meshOptions.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.name}
                                {m.priceModifierPerSqFt > 0
                                  ? ` (+₹${m.priceModifierPerSqFt}/sq.ft)`
                                  : ''}
                              </option>
                            ))}
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-brand-muted">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                        )}
                      </div>

                      {/* Hardware Level */}
                      <div>
                        <label
                          htmlFor="cfg-hardware"
                          className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider block mb-2"
                        >
                          4. Locking Hardware Accessories
                        </label>
                        <div className="relative">
                          <select
                            id="cfg-hardware"
                            value={state.hardwareId}
                            onChange={(e) =>
                              setState((prev) => ({
                                ...prev,
                                hardwareId: e.target.value,
                              }))
                            }
                            className="flex h-12 w-full rounded-xl border-2 border-brand-border bg-white px-4 pr-10 text-sm font-semibold text-brand-primary focus:border-brand-primary focus:outline-none appearance-none cursor-pointer"
                          >
                            {hardwareOptions.map((h) => (
                              <option key={h.id} value={h.id}>
                                {h.name}
                                {h.priceModifierPerUnit > 0
                                  ? ` (+${formatINR(h.priceModifierPerUnit)}/unit)`
                                  : ''}
                              </option>
                            ))}
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-brand-muted">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 5: CONTACT & HANDOFF */}
                  {currentStep === 5 && (
                    <div className="space-y-5">
                      <div>
                        <p className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider mb-1">
                          Installation Details &amp; Location
                        </p>
                        <p className="text-xs sm:text-sm text-brand-muted">
                          Provide your details below to generate your estimated price range.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label
                            htmlFor="cfg-name"
                            className="text-xs font-bold text-brand-primary block mb-1.5"
                          >
                            Your Name *
                          </label>
                          <input
                            id="cfg-name"
                            placeholder="Rajesh Kumar"
                            value={state.customerName}
                            onChange={(e) =>
                              setState((prev) => ({
                                ...prev,
                                customerName: e.target.value,
                              }))
                            }
                            className="flex h-12 w-full rounded-xl border-2 border-brand-border bg-white px-4 text-sm font-medium text-brand-primary placeholder:text-brand-muted-light focus:border-brand-primary focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="cfg-phone"
                            className="text-xs font-bold text-brand-primary block mb-1.5"
                          >
                            Your WhatsApp Phone *
                          </label>
                          <input
                            id="cfg-phone"
                            type="tel"
                            inputMode="tel"
                            placeholder="9505683584"
                            value={state.customerPhone}
                            onChange={(e) =>
                              setState((prev) => ({
                                ...prev,
                                customerPhone: e.target.value,
                              }))
                            }
                            className="flex h-12 w-full rounded-xl border-2 border-brand-border bg-white px-4 text-sm font-medium text-brand-primary placeholder:text-brand-muted-light focus:border-brand-primary focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="cfg-city"
                              className="text-xs font-bold text-brand-primary block mb-1.5"
                            >
                              City / Area (Rajahmundry) *
                            </label>
                            <input
                              id="cfg-city"
                              placeholder="Bommuru, Rajahmundry"
                              value={state.customerCity}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  customerCity: e.target.value,
                                }))
                              }
                              className="flex h-12 w-full rounded-xl border-2 border-brand-border bg-white px-4 text-sm font-medium text-brand-primary placeholder:text-brand-muted-light focus:border-brand-primary focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="cfg-time"
                              className="text-xs font-bold text-brand-primary block mb-1.5"
                            >
                              Preferred Callback Time *
                            </label>
                            <div className="relative">
                              <select
                                id="cfg-time"
                                value={state.preferredCallbackTime}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    preferredCallbackTime: e.target.value,
                                  }))
                                }
                                className="flex h-12 w-full rounded-xl border-2 border-brand-border bg-white px-4 pr-10 text-sm font-semibold text-brand-primary focus:border-brand-primary focus:outline-none appearance-none cursor-pointer"
                              >
                                <option value="morning">Morning (9:30 AM - 12:00 PM)</option>
                                <option value="afternoon">Afternoon (12:00 PM - 4:00 PM)</option>
                                <option value="evening">Evening (4:00 PM - 7:00 PM)</option>
                              </select>
                              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-brand-muted">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-1">
                          <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-brand-border bg-brand-ivory/50 p-3.5 min-h-[56px]">
                            <input
                              type="checkbox"
                              checked={state.installationRequired}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  installationRequired: e.target.checked,
                                }))
                              }
                              className="mt-0.5 w-5 h-5 accent-brand-primary border-brand-border rounded shrink-0 cursor-pointer"
                            />
                            <div className="text-xs text-brand-primary">
                              <span className="block font-extrabold text-[13px]">
                                Request professional installation service
                              </span>
                              <span className="block text-brand-muted mt-0.5 leading-snug">
                                End-to-end site prep, alignment, anchoring, and silicone waterproofing.
                              </span>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 6: ESTIMATED QUOTE SUMMARY */}
                  {currentStep === 6 && (
                    <div className="space-y-5">
                      <div className="text-center p-5 sm:p-6 bg-brand-ivory border-2 border-brand-hero-gold/70 rounded-2xl space-y-2">
                        <span className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider block">
                          Estimated Price Guide
                        </span>
                        <div className="text-2xl sm:text-4xl font-extrabold text-brand-primary tracking-tight tabular-nums">
                          {isQuoteOnly
                            ? 'Quote on site survey'
                            : `${formatINR(priceBreakdown.estimatedMinTotal)} – ${formatINR(
                                priceBreakdown.estimatedMaxTotal
                              )}`}
                        </div>
                        <p className="text-xs text-brand-muted font-semibold max-w-md mx-auto leading-relaxed">
                          Estimate only — final written quotation after free site measurement in Rajahmundry.
                        </p>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider border-b border-brand-border pb-1.5">
                          Configuration Highlights
                        </p>
                        <div className="grid grid-cols-2 gap-2.5 text-xs">
                          <div className="rounded-xl bg-brand-light/70 p-3">
                            <span className="text-brand-muted block mb-0.5">Material</span>
                            <span className="font-extrabold text-brand-primary">
                              {state.family === 'upvc' ? 'uPVC' : 'Aluminium'}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3">
                            <span className="text-brand-muted block mb-0.5">Type</span>
                            <span className="font-extrabold text-brand-primary">
                              {CATEGORY_LABELS[selectedTypeObj.category]}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3 col-span-2">
                            <span className="text-brand-muted block mb-0.5">Design</span>
                            <span className="font-extrabold text-brand-primary">
                              {selectedTypeObj?.name}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3">
                            <span className="text-brand-muted block mb-0.5">Profile Series</span>
                            <span className="font-extrabold text-brand-primary">
                              {selectedSeriesObj?.name}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3">
                            <span className="text-brand-muted block mb-0.5">
                              {isPerUnit ? 'Quantity' : 'Total Area'}
                            </span>
                            <span className="font-extrabold text-brand-primary tabular-nums">
                              {isPerUnit
                                ? `${Math.max(1, Math.round(priceBreakdown.areaSqFt))} unit(s)`
                                : `${formatSqFt(priceBreakdown.areaSqFt)} sq.ft`}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3">
                            <span className="text-brand-muted block mb-0.5">Profile Color</span>
                            <span className="font-extrabold text-brand-primary">
                              {selectedColorObj?.name}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3">
                            <span className="text-brand-muted block mb-0.5">Glass Option</span>
                            <span className="font-extrabold text-brand-primary">
                              {selectedGlassObj?.name}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3">
                            <span className="text-brand-muted block mb-0.5">Integrated Mesh</span>
                            <span className="font-extrabold text-brand-primary">
                              {selectedMeshObj?.name}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3">
                            <span className="text-brand-muted block mb-0.5">Lock Hardware</span>
                            <span className="font-extrabold text-brand-primary">
                              {selectedHardwareObj?.name}
                            </span>
                          </div>
                          <div className="rounded-xl bg-brand-light/70 p-3 col-span-2">
                            <span className="text-brand-muted block mb-0.5">Installation</span>
                            <span className="font-extrabold text-brand-primary">
                              {state.installationRequired ? 'Included' : 'Supply Only'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-brand-accent/70 border border-brand-hero-gold/60 flex items-start gap-2.5">
                        <Shield className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
                        <p className="text-xs text-brand-primary font-medium leading-relaxed">
                          Warranty terms depend on the profile and hardware grade you choose and are confirmed in writing with your final quotation after free site measurement in Rajahmundry.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Action Buttons */}
              <div className="mt-7 pt-5 border-t border-brand-border flex items-center justify-between gap-3">
                {currentStep > 1 && currentStep < 6 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-5 rounded-xl border-2 border-brand-border bg-white hover:bg-brand-light text-brand-primary text-sm font-bold transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 6 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[50px] px-6 sm:px-7 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-sm sm:text-[15px] font-extrabold transition-colors shadow-xs cursor-pointer ml-auto"
                  >
                    {currentStep === 5 ? 'View Estimate' : 'Next'}{' '}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="w-full space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2.5 w-full">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 min-h-[50px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 text-sm font-extrabold transition-colors shadow-xs whitespace-nowrap"
                      >
                        <Send className="w-4 h-4 shrink-0" /> Send Enquiry on WhatsApp
                      </a>
                      <a
                        href={formatTelHref(businessSettings.phone)}
                        className="sm:flex-none inline-flex items-center justify-center gap-2 min-h-[50px] rounded-xl border-2 border-brand-primary/20 bg-white hover:bg-brand-ivory text-brand-primary px-5 text-sm font-extrabold transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4 text-brand-secondary shrink-0" /> Call{' '}
                        {businessSettings.phone}
                      </a>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center justify-center gap-1 min-h-[44px] px-4 rounded-xl border border-brand-border bg-white hover:bg-brand-light text-brand-primary text-sm font-bold cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setError('');
                          setCurrentStep(1);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-brand-border bg-white hover:bg-brand-ivory text-brand-bronze text-sm font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Start Over
                      </button>
                    </div>
                    <p className="text-[11px] text-brand-muted text-center leading-relaxed font-semibold">
                      Estimate only — final written quotation after free site measurement in Rajahmundry.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Blueprint / Specs summary */}
        <div className="lg:col-span-4 min-w-0 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-brand-border bg-brand-ivory/40 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 bg-brand-primary text-white flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider">
                {currentStep === 3 ? 'Live Estimate Summary' : 'Style Preview & Estimate'}
              </span>
              <Scale className="w-4 h-4 text-brand-hero-gold" />
            </div>

            {currentStep !== 3 && (
              <div className="p-5 sm:p-6 flex flex-col items-center justify-center min-h-[220px] sm:min-h-[250px] border-b border-brand-border bg-white">
                {renderSVGBlueprint()}
                <div className="mt-4 flex items-center gap-2 text-xs font-extrabold text-brand-primary bg-brand-ivory px-4 py-1.5 rounded-full border border-brand-hero-gold/60 tabular-nums">
                  <span>
                    {isPerUnit
                      ? `${Math.max(1, Math.round(priceBreakdown.areaSqFt))} unit(s)`
                      : `${formatSqFt(priceBreakdown.areaSqFt)} sq.ft total`}
                  </span>
                </div>
              </div>
            )}

            <div className="p-5 sm:p-6 space-y-4">
              <h4 className="text-xs font-extrabold text-brand-bronze uppercase tracking-wider">
                Live Estimate Breakdown
              </h4>
              <div className="space-y-2.5 text-xs tabular-nums">
                <div className="flex justify-between gap-3">
                  <span className="text-brand-muted">Selection</span>
                  <span className="font-bold text-brand-primary text-right">
                    {state.family === 'upvc' ? 'uPVC' : 'Aluminium'} · {CATEGORY_LABELS[selectedTypeObj.category]}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-brand-muted shrink-0">Design</span>
                  <span className="font-bold text-brand-primary text-right leading-snug">
                    {selectedTypeObj.name}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-brand-muted">{isPerUnit ? 'Quantity' : 'Total Area'}</span>
                  <span className="font-bold text-brand-primary whitespace-nowrap">
                    {isPerUnit
                      ? `${Math.max(1, Math.round(priceBreakdown.areaSqFt))} unit(s)`
                      : `${formatSqFt(priceBreakdown.areaSqFt)} sq.ft`}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-brand-muted">
                    {isPerUnit ? 'Base Door Rate' : `Base Rate (${state.family === 'upvc' ? 'uPVC' : 'Aluminium'})`}
                  </span>
                  <span className="font-bold text-brand-primary whitespace-nowrap">
                    {isQuoteOnly
                      ? 'On survey'
                      : isPerUnit
                        ? `${formatINR(priceBreakdown.basePricePerSqFt)}/unit`
                        : `${formatINR(priceBreakdown.basePricePerSqFt)}/sq.ft`}
                  </span>
                </div>
                {priceBreakdown.seriesModifierPerSqFt > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-brand-muted">
                      Profile Series Addon ({selectedSeriesObj?.thickness})
                    </span>
                    <span className="font-bold text-brand-primary whitespace-nowrap shrink-0">
                      + {formatINR(priceBreakdown.seriesModifierPerSqFt)}/sq.ft
                    </span>
                  </div>
                )}
                {priceBreakdown.colorMultiplier > 1 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-brand-muted">
                      Color foil modifier ({selectedColorObj?.name})
                    </span>
                    <span className="font-bold text-brand-primary whitespace-nowrap shrink-0">
                      × {priceBreakdown.colorMultiplier}
                    </span>
                  </div>
                )}
                {priceBreakdown.glassModifierPerSqFt > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-brand-muted">
                      Glass Selection Addon ({selectedGlassObj?.name})
                    </span>
                    <span className="font-bold text-brand-primary whitespace-nowrap shrink-0">
                      + {formatINR(priceBreakdown.glassModifierPerSqFt)}/sq.ft
                    </span>
                  </div>
                )}
                {priceBreakdown.meshModifierPerSqFt > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-brand-muted">
                      Mosquito Screen Addon ({selectedMeshObj?.name})
                    </span>
                    <span className="font-bold text-brand-primary whitespace-nowrap shrink-0">
                      + {formatINR(priceBreakdown.meshModifierPerSqFt)}/sq.ft
                    </span>
                  </div>
                )}
                {priceBreakdown.hardwareModifierPerUnit > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-brand-muted">
                      Security Lock Accessories ({selectedHardwareObj?.name})
                    </span>
                    <span className="font-bold text-brand-primary whitespace-nowrap shrink-0">
                      +{formatINR(priceBreakdown.hardwareModifierPerUnit)}
                    </span>
                  </div>
                )}
                <div className="border-t border-brand-border pt-2.5 flex justify-between font-extrabold text-sm text-brand-primary">
                  <span>Material Subtotal</span>
                  <span>{formatINR(priceBreakdown.subtotal)}</span>
                </div>
                {state.installationRequired && (
                  <div className="flex justify-between text-brand-muted">
                    <span>Professional Installation Service</span>
                    <span className="font-bold">
                      {formatINR(priceBreakdown.installationPrice)}
                    </span>
                  </div>
                )}
                <div className="border-t border-brand-border pt-3 space-y-1.5">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 text-sm font-extrabold text-brand-primary">
                    <span>Estimated Range</span>
                    <span className="text-brand-bronze text-base">
                      {isQuoteOnly
                        ? 'Quote on survey'
                        : `${formatINR(priceBreakdown.estimatedMinTotal)} – ${formatINR(
                            priceBreakdown.estimatedMaxTotal
                          )}`}
                    </span>
                  </div>
                  <p className="text-[11px] text-brand-muted leading-snug">
                    Estimate only — final written quotation after free site measurement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
