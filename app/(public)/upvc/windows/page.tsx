import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'uPVC Windows in Rajahmundry | Sliding, Casement & Tilt-Turn | Viswakarma uPVC & Aluminium',
  description: 'Custom fabricated uPVC windows including 2/3 track sliding systems, openable casements, and fixed frames in Rajahmundry.',
};

export default function UpvcWindowsPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">WINDOW SYSTEMS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Custom Manufactured uPVC Windows
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          We manufacture uPVC windows specifically tuned for Indian tropical weather conditions. By incorporating specialized double-lip EPDM/TPE compression gaskets and multiple interlocking tracks, we completely block outside noise, dust, and rain leaks.
        </p>
        <div className="pt-2">
          <Link href="/upvc/configurator">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Configure uPVC Window Estimate <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Grid of Styles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-upvc.jpg" alt="Example uPVC sliding window" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-5 space-y-2.5">
              <h3 className="font-bold text-base text-brand-primary">Sliding Windows</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Smooth roller bearings with integrated mosquito mesh track slots. Ideal for bedrooms, kitchens and balconies.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2 py-0.5 rounded">
                Est. ₹450–₹600 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-white border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/upvc-casement.jpg" alt="Example uPVC casement openable window" loading="lazy" className="h-full w-full object-contain p-3" />
            </div>
            <CardContent className="p-5 space-y-2.5">
              <h3 className="font-bold text-base text-brand-primary">Casement Windows</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                100% openable outward sashes with stainless steel friction stays and compression gaskets for quiet rooms.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2 py-0.5 rounded">
                Est. ₹450–₹600 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-white border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/casement-window.jpg" alt="Example uPVC fixed picture window" loading="lazy" className="h-full w-full object-contain p-3" />
            </div>
            <CardContent className="p-5 space-y-2.5">
              <h3 className="font-bold text-base text-brand-primary">Fixed Windows</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Non-opening picture frames sealed against rain and dust, designed to bring maximum daylight into stairwells and elevations.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2 py-0.5 rounded">
                Est. ₹300–₹450 / sq.ft*
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero-poster.jpg" alt="Example glazed office partition system" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-5 space-y-2.5">
              <h3 className="font-bold text-base text-brand-primary">Office Partitions</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Fixed and glazed uPVC partitions for clean, acoustic separation in offices, clinics and home study rooms.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2 py-0.5 rounded">
                Est. ₹300–₹500 / sq.ft*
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
