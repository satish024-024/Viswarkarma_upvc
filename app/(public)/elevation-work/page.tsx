import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Elevation Glass Work in Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Toughened elevation glass, spider-fitting joints, and curtain wall work measured and installed in Rajahmundry.',
};

export default function ElevationWorkPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">FACADE GLAZING</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Structural Elevation Glass & Façades
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Transform your building&apos;s exterior. We custom engineer, fabricate, and install heavy structural glass facades, curtain wall panels, and spider fittings designed to withstand high-altitude wind load stresses.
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
              <img src="/images/cat-aluminium.jpg" alt="Example architectural aluminium and glass facade" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 sm:p-8 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">Spider Fitting Joints</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Stainless steel spider brackets supporting toughened glass panels for lobbies, storefronts and contemporary home facades.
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
              <img src="/images/hero-poster.jpg" alt="Example glazed elevation and curtain wall panels" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 sm:p-8 space-y-3">
              <h3 className="font-bold text-lg text-brand-primary">Semi-Unitized Curtain Walls</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Aluminium mullion-and-transom glazing grids measured and sealed on site for commercial fronts and modern residential elevations.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Final written quote on site survey
              </span>
            </CardContent>
          </div>
        </Card>
      </div>
      <p className="text-[11px] text-brand-muted">
        * Example system photos shown. Final written quotation depends on facade dimensions, structural framing and glass specification after free site measurement in Rajahmundry.
      </p>

    </div>
  );
}
