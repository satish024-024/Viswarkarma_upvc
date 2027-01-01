import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Glass Railings in Rajahmundry | Frameless Balcony Glass | Viswakarma uPVC & Aluminium',
  description: 'Frameless glass railings for balconies, terraces and stairs using toughened safety glass and stainless steel fittings in Rajahmundry.',
};

export default function GlassRailingPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">ARCHITECTURAL GLAZING</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Frameless Glass Balustrades & Railings
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Create panoramic, unobstructed views in your balcony or terrace. We manufacture and install premium structural glass balustrades using heavy laminated toughened safety glass anchored by solid marine-grade stainless steel floor fittings.
        </p>
        <div className="pt-2">
          <Link href="/contact">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Book Site Survey & Pricing <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[16/10] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-glass.jpg" alt="Example frameless balcony glass railing with stainless steel spigots" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 sm:p-8 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">Frameless Spigot Systems</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Toughened laminated safety glass mounted on corrosion-resistant SS316 floor spigots for unobstructed balcony views.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Final written quote on site survey
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[16/10] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero-poster.jpg" alt="Example architectural glass railing and balcony opening" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 sm:p-8 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">U-Channel Profiles & Handrails</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Glass panels slotted into floor-mounted aluminium U-channels with slim stainless steel top handrails for alignment and safety.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Final written quote on site survey
              </span>
            </CardContent>
          </div>
        </Card>
      </div>
      <p className="text-[11px] text-brand-muted">
        * Example system photos shown. Final written quotation depends on running feet, glass thickness and fitting grade after free site measurement in Rajahmundry.
      </p>

    </div>
  );
}
