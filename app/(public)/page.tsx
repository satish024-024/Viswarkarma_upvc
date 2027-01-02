import React from 'react';
import Link from 'next/link';
import { Award, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import DesktopHero from '@/components/public/DesktopHero';
import HomeConfigurator from '@/components/public/HomeConfigurator';
import FullHouseMeshSection from '@/components/public/FullHouseMeshSection';
import {
  businessSettings,
  serviceVerticals,
  testimonialsList,
} from '@/lib/data/business';
import { catalogueItems } from '@/lib/catalogue';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

const DEFAULT_WA_MESSAGE =
  "Hello Viswakarma, I'd like to arrange a site visit for my home in Rajahmundry. Please let me know a convenient time.";

export default function Homepage() {
  return (
    <div className="w-full bg-white pb-24 lg:pb-16">
      {/* 1. Desktop-only door-opening hero (strictly no video on mobile) */}
      <DesktopHero />

      {/* 2. Shared Homepage Section: Mobile first screen & Desktop after-hero */}
      <HomeConfigurator />

      {/* 3. Calm secondary workshop info & full catalogue access below the fold */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[5%] pt-4 pb-10 lg:pb-14 space-y-12">
        {/* Full House Mosquito Mesh Package (Doors + Windows) */}
        <FullHouseMeshSection />

        {/* Since 1996 Trust Band */}
        <div className="rounded-2xl bg-brand-primary text-white overflow-hidden">
          <div className="px-6 sm:px-10 py-3.5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-semibold tracking-wide text-brand-hero-action flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-hero-gold shrink-0" aria-hidden="true" />
              Trusted Local Workshop &middot; Serving Rajahmundry Since 1996
            </span>
            <span className="text-slate-300">
              Bommuru, Rajahmundry 533124 &middot; Mon–Sat 9:30 AM – 7:00 PM
            </span>
          </div>
          <div className="py-8 px-6 sm:px-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-brand-hero-gold">
                25+ Years
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-slate-300">
                Fabricating Since 1996
              </span>
            </div>
            <div className="space-y-1 md:border-l md:border-white/15">
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-brand-hero-gold">
                2 Materials
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-slate-300">
                uPVC &amp; Aluminium
              </span>
            </div>
            <div className="space-y-1 md:border-l md:border-white/15">
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-brand-hero-gold">
                Family
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-slate-300">
                Run Workshop in Bommuru
              </span>
            </div>
            <div className="space-y-1 md:border-l md:border-white/15">
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-brand-hero-gold">
                Free
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-slate-300">
                Site Measurement
              </span>
            </div>
          </div>
        </div>

        {/* Full Systems Directory */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-sans text-2xl sm:text-[28px] font-extrabold tracking-[-0.02em] text-brand-primary">
              All systems under one roof
            </h2>
            <Link
              href="/catalogue"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-bronze border-b border-brand-bronze pb-0.5 hover:text-brand-primary hover:border-brand-primary"
            >
              Full catalogue ({catalogueItems.length})
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {serviceVerticals.map((cat) => (
              <Link
                key={cat.id}
                href={cat.id === 'mesh' ? '/mesh/mosquito-mesh' : '/' + cat.slug}
                className="group flex flex-col justify-between gap-3 rounded-xl border border-brand-border bg-white p-4 hover:border-brand-primary/40 transition-colors"
              >
                <span className="text-[15px] font-bold text-brand-primary group-hover:text-brand-bronze transition-colors">
                  {cat.title}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-bronze">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Verified Public Rating & Workshop Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {testimonialsList.map((t) => (
            <div
              key={t.id}
              className="lg:col-span-5 rounded-2xl border border-brand-border bg-brand-light/60 p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-amber-600">
                  <span aria-hidden="true">★★★★★</span>
                  <span className="ml-1.5 text-xs font-extrabold text-brand-primary">
                    4.6 / 5
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-slate-600">
                  Justdial (6 ratings)
                </span>
              </div>
              <p className="text-sm text-brand-primary leading-relaxed">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="border-t border-brand-border pt-3 flex justify-between items-center text-xs">
                <span className="font-bold text-brand-primary">{t.name}</span>
                <span className="text-slate-600">{t.location}</span>
              </div>
            </div>
          ))}

          <div className="lg:col-span-7 rounded-2xl border border-brand-border bg-white p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-brand-primary">
                Visit or call our Bommuru workshop
              </h2>
              <p className="text-sm text-slate-600">
                {businessSettings.address} &middot; {businessSettings.hours}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={formatTelHref(businessSettings.phone)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-brand-primary text-white text-sm font-bold hover:bg-brand-primary-hover transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                Call {businessSettings.phone}
              </a>
              <a
                href={formatWhatsAppHref(
                  businessSettings.whatsapp,
                  DEFAULT_WA_MESSAGE
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl border border-brand-primary/25 bg-white text-brand-primary text-sm font-bold hover:bg-brand-light transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                WhatsApp for site visit
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 text-sm font-semibold text-brand-bronze hover:text-brand-primary underline underline-offset-4"
              >
                Full configurator
              </Link>
            </div>
          </div>
        </div>
        {/* Find Us — Google Map */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-sans text-2xl sm:text-[28px] font-extrabold tracking-[-0.02em] text-brand-primary">
              Find our workshop
            </h2>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Viswakarma+uPVC+%26+Aluminium+Bommuru+Rajahmundry+533124"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-bronze border-b border-brand-bronze pb-0.5 hover:text-brand-primary"
            >
              Get Directions
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="text-sm text-slate-600">{businessSettings.address}</p>
          <div className="overflow-hidden rounded-2xl border border-brand-border">
            <iframe
              title="Viswakarma uPVC and Aluminium location map"
              src="https://www.google.com/maps?q=Viswakarma+uPVC+%26+Aluminium+Bommuru+Rajahmundry+533124&output=embed"
              className="w-full h-[320px] lg:h-[400px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
