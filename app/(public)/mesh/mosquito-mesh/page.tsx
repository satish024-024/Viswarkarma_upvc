import React from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MeshCatalogueShowcase from '@/components/public/MeshCatalogueShowcase';
import FullHouseMeshSection from '@/components/public/FullHouseMeshSection';
import { businessSettings, categoryGuides } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

export const metadata = {
  title:
    'Mosquito Mesh Systems (9 Types) & Full House Package | Viswakarma Rajahmundry',
  description:
    'Explore 9 installed mosquito mesh types in Rajahmundry: fixed fiberglass, velcro/magnetic, sliding, hinged, pleated retractable, roller retractable, SS304 security mesh door, aluminium mesh, and polyester pleated. Includes 2BHK/3BHK full-house estimates.',
};

const WA_MSG =
  'Hello Viswakarma uPVC & Aluminium, I would like a free measurement and quote for mosquito mesh (doors + windows) in Rajahmundry.';

export default function MosquitoMeshPage() {
  const meshItems = categoryGuides.filter((g) => g.group === 'Mesh');

  return (
    <div className="py-10 sm:py-16 space-y-12 sm:space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-extrabold text-brand-secondary uppercase tracking-wider block">
          INSECT SCREENS · {meshItems.length} STYLES
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight leading-tight">
          Mosquito Mesh for Doors &amp; Windows
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Keep mosquitoes, flies, and insects out while enjoying fresh evening airflow across every room. Compare all 9 styles across fiberglass, aluminium, polyester, and SS304 stainless steel — with India 2026 installed estimate rates and 2BHK/3BHK full-house packages.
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
          <a
            href={formatWhatsAppHref(businessSettings.whatsapp, WA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-lg transition-colors"
          >
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>

      {/* Interactive 9-Design Catalogue with Details-on-Select */}
      <section aria-labelledby="mesh-types-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="mesh-types-heading"
              className="text-2xl sm:text-3xl font-extrabold text-brand-primary tracking-tight"
            >
              All 9 mosquito mesh types
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-1">
              Tap any card to view materials, hardware, benefits, and installed estimate rate*
            </p>
          </div>
          <Link
            href="/catalogue"
            className="text-xs sm:text-sm font-bold text-brand-bronze border-b border-brand-bronze pb-0.5 hover:text-brand-primary"
          >
            Full product catalogue →
          </Link>
        </div>

        <MeshCatalogueShowcase items={meshItems} />
      </section>

      {/* Full House Mosquito Mesh Package (Doors + Windows, 2BHK / 3BHK) */}
      <FullHouseMeshSection showMeshPageLink={false} id="full-house-mesh-package" />

      <p className="text-[11px] text-brand-muted text-center">
        * Example system photos shown. Rates are India 2026 installed estimate guides only — final written quotation provided after free site measurement in Rajahmundry.
      </p>
    </div>
  );
}
