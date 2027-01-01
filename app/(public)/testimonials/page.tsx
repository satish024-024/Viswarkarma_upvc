import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { testimonialsList } from '@/lib/data/business';

export const metadata = {
  title: 'Customer Ratings & Reviews | Viswakarma uPVC & Aluminium, Rajahmundry',
  description: 'Verified public ratings for Viswakarma uPVC & Aluminium window and door fabrication in Bommuru, Rajahmundry.',
};

export default function TestimonialsPage() {
  return (
    <div className="py-12 sm:py-16 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="space-y-3 max-w-2xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">CUSTOMER FEEDBACK</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
          Verified Ratings in Rajahmundry
        </h1>
        <p className="text-sm text-brand-muted leading-relaxed">
          We publish only verified public ratings here and add named homeowner reviews as we collect them. Visit our Bommuru workshop to inspect profiles and workmanship in person.
        </p>
      </div>

      {/* Grid */}
      <div className={`grid grid-cols-1 ${testimonialsList.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2'} gap-8`}>
        {testimonialsList.map((t) => (
          <Card key={t.id} className="border-brand-border bg-white p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="text-sm">★</span>
                ))}
                <span className="text-sm opacity-60">★</span>
                <span className="ml-1.5 text-xs font-extrabold text-brand-primary">4.6 / 5</span>
              </div>
              <span className="text-[10px] font-semibold text-brand-muted">Justdial (6 ratings)</span>
            </div>
            <p className="text-xs sm:text-sm text-brand-primary italic leading-relaxed">
              &ldquo;{t.content}&rdquo;
            </p>
            <div className="border-t border-brand-light pt-4 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-brand-primary block">{t.name}</span>
                <span className="text-brand-muted text-[10px] block">{t.role}</span>
              </div>
              <div className="text-right">
                <span className="font-semibold text-brand-secondary block">{t.projectType}</span>
                <span className="text-brand-muted text-[10px] block">{t.location}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link href="/quote">
          <Button className="font-bold">Get Price Estimate</Button>
        </Link>
        <Link href="/contact">
          <Button variant="secondary" className="font-bold">Book Free Site Measurement</Button>
        </Link>
      </div>

    </div>
  );
}
