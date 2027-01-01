import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  ArrowRight,
  ShieldCheck,
  Home,
} from 'lucide-react';
import { businessSettings } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

interface FullHouseMeshSectionProps {
  /** Compact mode hides the redundant link to /mesh/mosquito-mesh when already on that page. */
  showMeshPageLink?: boolean;
  id?: string;
}

const FULL_HOUSE_WA_MESSAGE =
  'Hello Viswakarma uPVC & Aluminium! I want a Full House Mosquito Mesh quote covering all doors and windows (2BHK / 3BHK) in Rajahmundry. Please share types, material options, and free site measurement availability.';

const PACKAGES = [
  {
    name: '2BHK Full House',
    openings: 'Approx. 5–6 windows + 1–2 balcony / utility doors',
    area: '~110 – 150 sq.ft total mesh area',
    tiers: [
      { label: 'Fiberglass / Velcro-Magnetic', range: 'Est. ₹7,000 – ₹18,000*' },
      { label: 'Sliding Framed / Aluminium', range: 'Est. ₹14,000 – ₹45,000*' },
      { label: 'Pleated / Roller Retractable', range: 'Est. ₹28,000 – ₹75,000*' },
      { label: 'SS304 Door + Window Mix', range: 'Est. ₹32,000 – ₹80,000*' },
    ],
    waMessage:
      'Hello Viswakarma uPVC & Aluminium! I need a Full House Mosquito Mesh estimate for a 2BHK home (all doors & windows) in Rajahmundry.',
  },
  {
    name: '3BHK Full House',
    openings: 'Approx. 7–9 windows + 2–3 balcony / main / utility doors',
    area: '~170 – 230 sq.ft total mesh area',
    tiers: [
      { label: 'Fiberglass / Velcro-Magnetic', range: 'Est. ₹10,500 – ₹28,000*' },
      { label: 'Sliding Framed / Aluminium', range: 'Est. ₹21,000 – ₹69,000*' },
      { label: 'Pleated / Roller Retractable', range: 'Est. ₹43,000 – ₹1,15,000*' },
      { label: 'SS304 Door + Window Mix', range: 'Est. ₹50,000 – ₹1,25,000*' },
    ],
    waMessage:
      'Hello Viswakarma uPVC & Aluminium! I need a Full House Mosquito Mesh estimate for a 3BHK home (all doors & windows) in Rajahmundry.',
  },
];

const MATERIAL_SUMMARY = [
  {
    name: 'Fiberglass',
    bestFor: 'Budget bedrooms, kitchens & removable magnetic screens',
    rate: 'Est. ₹60–₹120 / sq.ft*',
  },
  {
    name: 'Aluminium',
    bestFor: 'Rigid, rust-proof sliding & hinged frames for coastal humidity',
    rate: 'Est. ₹150–₹300 / sq.ft*',
  },
  {
    name: 'Polyester',
    bestFor: 'UV-resistant accordion pleated screens for wide balconies',
    rate: 'Est. ₹250–₹400 / sq.ft*',
  },
  {
    name: 'SS304 Steel',
    bestFor: 'Pet-, rodent- & cut-resistant security mesh doors & windows',
    rate: 'Est. ₹350–₹650 / sq.ft*',
  },
];

const COVERAGE_POINTS = [
  'Main entrance, balcony & sit-out doors',
  'Bedrooms, living room & kitchen windows',
  'Bathrooms, utility ducts & ventilators',
  'Mix & match materials per opening',
];

export default function FullHouseMeshSection({
  showMeshPageLink = true,
  id = 'full-house-mesh',
}: FullHouseMeshSectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-[88px] rounded-2xl border border-brand-border bg-brand-ivory/55 p-5 sm:p-8 lg:p-10 space-y-7"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-bronze">
            <Home className="w-3.5 h-3.5 text-brand-secondary" aria-hidden="true" />
            Full House Mosquito Mesh Package
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-[-0.02em] text-brand-primary leading-tight">
            Doors &amp; windows covered — every opening in your home
          </h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
            Protect your entire flat or independent house in one visit. We measure every door, window, balcony, and ventilator and recommend the right mix of fiberglass, aluminium, polyester, or SS304 stainless steel mesh.
          </p>
        </div>

        {showMeshPageLink && (
          <Link
            href="/mesh/mosquito-mesh"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-bronze border-b border-brand-bronze pb-0.5 hover:text-brand-primary hover:border-brand-primary transition-colors w-fit shrink-0"
          >
            <span>Compare all 9 mesh styles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Coverage Checklist */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs sm:text-sm font-semibold text-brand-primary">
        {COVERAGE_POINTS.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2 rounded-xl bg-white border border-brand-border/80 px-3.5 py-2.5"
          >
            <CheckCircle2
              className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* 2BHK & 3BHK Estimate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {PACKAGES.map((pkg) => (
          <div
            key={pkg.name}
            className="rounded-2xl border border-brand-border bg-white overflow-hidden shadow-xs flex flex-col justify-between"
          >
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3 border-b border-brand-border pb-3.5">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-brand-primary">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-brand-muted mt-0.5">{pkg.openings}</p>
                </div>
                <span className="shrink-0 rounded-full bg-brand-accent px-2.5 py-1 text-[10.5px] font-bold text-brand-accent-text whitespace-nowrap">
                  {pkg.area.split(' total')[0]}
                </span>
              </div>

              <div className="space-y-2.5">
                {pkg.tiers.map((tier) => (
                  <div
                    key={tier.label}
                    className="flex items-baseline justify-between gap-3 text-xs sm:text-sm border-b border-dashed border-slate-200 pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="text-brand-muted font-medium">{tier.label}</span>
                    <span className="font-extrabold text-brand-primary tabular-nums whitespace-nowrap">
                      {tier.range}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1">
              <a
                href={formatWhatsAppHref(businessSettings.whatsapp, pkg.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                Get {pkg.name} Quote on WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* 4 Mesh Materials Strip */}
      <div className="space-y-3">
        <p className="text-xs font-extrabold uppercase tracking-wider text-brand-bronze">
          Materials Available (Installed Estimates · India 2026)
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {MATERIAL_SUMMARY.map((mat) => (
            <div
              key={mat.name}
              className="rounded-xl border border-brand-border bg-white p-3.5 sm:p-4 space-y-1"
            >
              <span className="block text-sm font-extrabold text-brand-primary">
                {mat.name}
              </span>
              <span className="block text-xs font-bold text-brand-bronze tabular-nums">
                {mat.rate}
              </span>
              <p className="text-[11.5px] text-brand-muted leading-snug pt-0.5">
                {mat.bestFor}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Strip */}
      <div className="pt-2 border-t border-brand-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-2 text-xs text-brand-muted max-w-xl">
          <ShieldCheck
            className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>
            *Example installed estimate ranges only (doors + windows, Rajahmundry 2026 guides). Exact pricing depends on actual opening sizes, frame compatibility, and mesh grade. Written quote provided after free site measurement.
          </span>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href={formatWhatsAppHref(
              businessSettings.whatsapp,
              FULL_HOUSE_WA_MESSAGE
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            Book Free Home Survey
          </a>
          <a
            href={formatTelHref(businessSettings.phone)}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl border border-brand-primary/25 bg-white hover:bg-brand-light text-brand-primary text-sm font-bold transition-colors"
          >
            <Phone className="w-4 h-4 text-brand-secondary shrink-0" aria-hidden="true" />
            Call
          </a>
        </div>
      </div>
    </section>
  );
}
