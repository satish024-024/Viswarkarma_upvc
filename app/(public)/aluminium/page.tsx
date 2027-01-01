import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Aluminium Windows & Doors in Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Slim architectural aluminium windows and doors fabricated in Bommuru, Rajahmundry. Powder-coated and anodized finishes.',
};

export default function AluminiumOverviewPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Hero Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">SLIM ARCHITECTURAL FRAMES</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight leading-tight">
            Architectural Aluminium Systems
          </h1>
          <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
            Our structural-grade aluminium profiles offer unparalleled mechanical strength and slim frames. Perfect for modern architects, builders, and villa owners seeking massive sliding glass panels, high wind-load tolerances for high-rises, and durable anodized or powder-coated finishes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/aluminium/configurator">
              <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
                Configure Aluminium Estimate <ArrowRight className="w-4 h-4" />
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
              src="/images/cat-aluminium.jpg"
              alt="Example slim aluminium sliding window system"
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
                <span className="text-brand-muted">Profile Grade Alloy</span>
                <span className="text-brand-primary font-bold">6063 T6 Architectural</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Thermal Break Isolation</span>
                <span className="text-brand-primary font-bold">Polyamide Strips (Optional)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Anodizing Thickness</span>
                <span className="text-brand-primary font-bold">up to 20-25 Microns</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Max Opening Width</span>
                <span className="text-brand-primary font-bold">Unlimited multi-tracks</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-vertical links grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-brand-border pt-12">
        <Card className="border-brand-border overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-video bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-aluminium.jpg" alt="Example aluminium sliding window" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="p-6 sm:p-8 pb-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-brand-primary">Aluminium Windows</h3>
                <span className="text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">Est. ₹350–₹750/sq.ft*</span>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed">
                Available in slimline horizontal sliding designs, fixed panoramic sashes, and outward-swinging casement units. Low maintenance, high strength.
              </p>
            </div>
          </div>
          <div className="px-6 sm:px-8 pb-6 sm:pb-8">
            <Link href="/aluminium/windows">
              <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1">
                Browse Windows <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </Card>

        <Card className="border-brand-border overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-video bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/glass-sliding-door.jpg" alt="Example aluminium sliding patio door" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="p-6 sm:p-8 pb-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-brand-primary">Aluminium Doors</h3>
                <span className="text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">Est. ₹650–₹900/sq.ft*</span>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed">
                Engineered for large balcony layouts, panoramic sit-outs, and heavy commercial swing doors. Low floor tracks and smooth-rolling lift-and-slide layouts.
              </p>
            </div>
          </div>
          <div className="px-6 sm:px-8 pb-6 sm:pb-8">
            <Link href="/aluminium/doors">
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
