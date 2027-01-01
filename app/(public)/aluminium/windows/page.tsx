import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Aluminium Windows in Rajahmundry | Sliding & Casement | Viswakarma uPVC & Aluminium',
  description: 'Custom fabricated aluminium windows with slim profiles and powder-coated finishes at our Bommuru, Rajahmundry workshop.',
};

export default function AluminiumWindowsPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">WINDOW SYSTEMS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Architectural Aluminium Windows
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Our aluminium windows utilize premium 6063 T6 structural alloys. By taking advantage of metal&apos;s inherent strength, we fabricate frames with minimal sightline widths, giving you maximum glass area for modern, daylight-filled rooms.
        </p>
        <div className="pt-2">
          <Link href="/aluminium/configurator">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Configure Aluminium Window Estimate <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Grid of Styles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-aluminium.jpg" alt="Example slim aluminium sliding window" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-base text-brand-primary">Slim Sliding Windows</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Minimal sightlines with double brush seals and smooth bottom-rolling tracks for panoramic views and effortless sliding.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹550–₹700 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-white border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/upvc-casement.jpg" alt="Example architectural casement window" loading="lazy" className="h-full w-full object-contain p-3" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-base text-brand-primary">Architectural Casement</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Openable windows with friction hinges and compression seals for strong acoustic and weather sealing.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹600–₹750 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero-poster.jpg" alt="Example fixed picture glass panel" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-base text-brand-primary">Fixed Picture & Partitions</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Slim aluminium frames holding toughened or double-glazed glass for daylight-filled rooms and office partitions.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹350–₹500 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>
      </div>
      <p className="text-[11px] text-brand-muted">
        * Example system photos shown. Rates are estimate-only price guides — final written quotation provided after free site measurement in Rajahmundry.
      </p>

    </div>
  );
}
