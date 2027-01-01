import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Aluminium Doors in Rajahmundry | Sliding & Bi-Fold | Viswakarma uPVC & Aluminium',
  description: 'Custom aluminium balcony sliding doors, bi-fold doors, and entrance doors fabricated in Rajahmundry.',
};

export default function AluminiumDoorsPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">DOOR SYSTEMS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Heavy-Duty Aluminium Balcony Doors
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Designed specifically to bridge indoor spaces and outdoor balconies. Utilizing heavy structural frames, we fabricate panoramic sliding door panels, folding stack sashes, and robust swing entrance doors that carry large glass sheets cleanly.
        </p>
        <div className="pt-2">
          <Link href="/aluminium/configurator">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Configure Aluminium Door Estimate <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Grid of Styles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[16/10] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/glass-sliding-door.jpg" alt="Example aluminium sliding patio door" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 sm:p-8 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">Heavy Sliding Patio Doors</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Multi-track sliding panels and lift-and-slide layouts with low thresholds, allowing wide glass sashes to glide smoothly.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹650–₹900 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[16/10] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-aluminium.jpg" alt="Example aluminium balcony glass door" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 sm:p-8 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">Casement & Bi-Fold Glass Doors</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Swing and folding glass doors that open wide to connect balconies and patios with indoor living areas.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹850–₹1,050 / sq.ft*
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
