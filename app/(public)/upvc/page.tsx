import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'uPVC Windows & Doors in Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Custom uPVC profiles fabricated in Bommuru, Rajahmundry. Offering sound reduction, thermal insulation, waterproofing, and multi-point locks.',
};

export default function UpvcOverviewPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Hero Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">PREMIUM VINYL SYSTEM</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight leading-tight">
            High-Performance uPVC Framing Profiles
          </h1>
          <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
            Our uPVC window and door systems are fabricated using UV-stabilized impact-resistant compound extrusions. Unlike cheap vinyl that yellows or warps under direct sun, our profiles are steel-reinforced and corner-welded for durable, weather-tight performance.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/upvc/configurator">
              <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
                Configure uPVC Estimate <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="secondary" className="font-bold">Book Free Site Survey</Button>
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 space-y-4">
          <div className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cat-upvc.jpg"
              alt="Example uPVC sliding window and balcony door system"
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="block px-4 py-2 text-[10px] font-medium text-brand-muted bg-slate-50 border-t border-brand-border">
              Example system photo — custom sizes fabricated in Bommuru, Rajahmundry.
            </span>
          </div>
          <div className="bg-slate-50 border border-brand-border p-6 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold text-brand-primary uppercase tracking-wider block border-b border-brand-border pb-2">Technical Properties</h3>
            <div className="space-y-2 text-xs font-medium">
              <div className="flex justify-between">
                <span className="text-brand-muted">Profile Chamber Count</span>
                <span className="text-brand-primary font-bold">3, 4, or 5 Chambers</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Steel Reinforcement</span>
                <span className="text-brand-primary font-bold">1.5mm - 2.0mm Galvanized</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Acoustic Reduction</span>
                <span className="text-brand-primary font-bold">up to 38 - 42 Decibels</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">U-Value (Thermal loss)</span>
                <span className="text-brand-primary font-bold">1.2 - 1.8 W/m²K</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-vertical links grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-brand-border pt-12">
        <Card className="border-brand-border overflow-hidden flex flex-col justify-between">
          <div>
            <div className="bg-white border-b border-brand-border aspect-video overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/upvc-casement.jpg"
                alt="Example uPVC casement window"
                loading="lazy"
                className="h-full w-full object-contain p-3"
              />
            </div>
            <div className="p-6 sm:p-8 pb-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-brand-primary">uPVC Windows</h3>
                <span className="text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">Est. ₹300–₹600/sq.ft*</span>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed">
                Choose from outward-swinging casement sashes, space-saving multi-track horizontal sliders, fixed picture windows, and office partitions.
              </p>
            </div>
          </div>
          <div className="px-6 sm:px-8 pb-6 sm:pb-8">
            <Link href="/upvc/windows">
              <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1">
                Browse Windows <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </Card>

        <Card className="border-brand-border overflow-hidden flex flex-col justify-between">
          <div>
            <div className="bg-slate-100 border-b border-brand-border aspect-video overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/upvc-double-door.jpg"
                alt="Example uPVC French double door"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 pb-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-brand-primary">uPVC Doors</h3>
                <span className="text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">Est. ₹400–₹800/sq.ft*</span>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed">
                Available as French double doors, sliding balcony patio doors, or solid panel doors for utility and bathroom spaces with multi-point locks.
              </p>
            </div>
          </div>
          <div className="px-6 sm:px-8 pb-6 sm:pb-8">
            <Link href="/upvc/doors">
              <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1">
                Browse Doors <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
      <p className="text-[11px] text-brand-muted text-center">
        * Estimate-only price guide based on standard sizes and clear glass. Final written quotation provided after free site measurement in Rajahmundry.
      </p>

    </div>
  );
}
