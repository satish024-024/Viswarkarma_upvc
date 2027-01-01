import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'uPVC Doors in Rajahmundry | Sliding & Swing | Viswakarma uPVC & Aluminium',
  description: 'Heavy-duty custom fabricated uPVC sliding balcony doors and openable terrace doors with multi-point locks in Rajahmundry.',
};

export default function UpvcDoorsPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">DOOR SYSTEMS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Heavy-Duty Custom uPVC Doors
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Our door frames utilize larger, thick-walled uPVC profiles with heavy steel reinforcement. They are designed to withstand frequent use, carry heavy double-glazed units (DGU) easily, and seal tightly to block outdoor sound and dust.
        </p>
        <div className="pt-2">
          <Link href="/upvc/configurator">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Configure uPVC Door Estimate <ArrowRight className="w-4 h-4" />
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
              <img src="/images/hero-poster.jpg" alt="Example uPVC sliding balcony door" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">Sliding Balcony Doors</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Wide patio and balcony sliders on reinforced tracks with smooth tandem rollers and toughened glass options.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹400–₹600 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/upvc-double-door.jpg" alt="Example uPVC French double door" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">French & Casement Doors</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Double-leaf swing doors for terraces and sit-outs with full perimeter gaskets and key-locking multi-point cylinders.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹500–₹800 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/upvc-modern.jpg" alt="Example uPVC panel door" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">Panel & Utility Doors</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Moisture-resistant solid panel and glass utility doors ideal for bathrooms, kitchens and wash areas.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹7,500–₹9,500 / unit*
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
