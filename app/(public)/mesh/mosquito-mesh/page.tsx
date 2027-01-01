import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Mosquito Mesh Systems in Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Pleated, sliding, roll-up, SS304 and fiberglass mosquito mesh fitted for windows and balcony doors in Rajahmundry.',
};

export default function MosquitoMeshPage() {
  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">INSECT PROTECTION</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Mosquito Mesh & Flyscreen Systems
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Ensure fresh air and ventilation without mosquitoes or pests entering your home. We custom manufacture integrated flyscreens using high-durability mesh options tailored for our uPVC and aluminium window systems.
        </p>
        <div className="pt-2 flex gap-4">
          <Link href="/quote">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Calculate Estimate <ArrowRight className="w-4 h-4" />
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
              <img src="/images/cat-mesh.jpg" alt="Example pleated mosquito mesh door" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-base text-brand-primary">Pleated (Folding) Mesh</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Folds neatly inside the track when open. Ideal for wide balcony sliding doors, villas and frequent-use openings.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹180–₹220 / sq.ft* add-on
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-white border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/ss-mesh.jpg" alt="Example SS304 stainless steel mosquito mesh" loading="lazy" className="h-full w-full object-contain p-3" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-base text-brand-primary">SS304 Stainless Steel Shield</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                High-tensile rust-resistant stainless steel mesh that resists tearing from pets and rodents while keeping airflow open.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹120–₹150 / sq.ft* add-on
              </span>
            </CardContent>
          </div>
        </Card>

        <Card className="border-brand-border bg-white overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[4/3] bg-slate-100 border-b border-brand-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cat-upvc.jpg" alt="Example sliding window with integrated mosquito mesh" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-base text-brand-primary">Sliding & Fiberglass Mesh</h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                Budget-friendly invisible fiberglass mesh fitted into dedicated sliding tracks for bedrooms, kitchens and balconies.
              </p>
              <span className="inline-block text-[11px] font-bold text-brand-secondary bg-brand-accent px-2.5 py-0.5 rounded">
                Est. ₹40–₹80 / sq.ft* add-on
              </span>
            </CardContent>
          </div>
        </Card>
      </div>
      <p className="text-[11px] text-brand-muted">
        * Example system photos shown. Rates are estimate-only add-on guides — final written quotation provided after free site measurement in Rajahmundry.
      </p>

    </div>
  );
}
