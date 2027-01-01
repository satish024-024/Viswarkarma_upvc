import React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { businessSettings, faqsList } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

export const metadata = {
  title: 'Frequently Asked Questions | Viswakarma uPVC & Aluminium, Rajahmundry',
  description: 'Answers about uPVC vs aluminium windows, installation timelines, mosquito mesh, warranty terms, and free site measurement in Rajahmundry.',
};

export default function FAQPage() {
  return (
    <div className="py-12 sm:py-16 space-y-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="space-y-3 max-w-2xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">ANSWERS & EXPLANATIONS</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-brand-muted leading-relaxed">
          Common questions about uPVC and aluminium profiles, installation timelines, mosquito mesh, and free site measurement in Rajahmundry.
        </p>
      </div>

      {/* FAQs List */}
      <div className="space-y-4">
        {faqsList.map((faq) => (
          <Card key={faq.id} className="border-brand-border bg-white overflow-hidden">
            <CardContent className="p-6 space-y-3">
              <h3 className="font-bold text-sm sm:text-base text-brand-primary flex items-start gap-3">
                <span className="text-brand-secondary text-xs uppercase bg-brand-light px-2 py-0.5 rounded font-bold mt-0.5 flex-shrink-0">Q</span>
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed pl-8">
                {faq.answer}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA */}
      <Card className="border-brand-border bg-slate-50 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-brand-primary">Still have a question?</h2>
          <p className="text-xs text-brand-muted">
            Call {businessSettings.phone} or send your opening sizes on WhatsApp for a free site measurement in Rajahmundry.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 flex-shrink-0">
          <Link href="/quote">
            <Button size="sm" className="font-bold">Get Estimate</Button>
          </Link>
          <a href={formatTelHref(businessSettings.phone)}>
            <Button variant="secondary" size="sm" className="font-bold">Call Now</Button>
          </a>
          <a
            href={formatWhatsAppHref(businessSettings.whatsapp, "Hello Viswakarma uPVC & Aluminium, I have a question about windows/doors in Rajahmundry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </Card>

    </div>
  );
}
