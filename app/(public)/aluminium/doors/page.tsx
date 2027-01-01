import React from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, MessageSquare, CheckCircle2, Wrench } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { businessSettings, categoryGuides } from '@/lib/data/business';
import { formatTelHref, formatWhatsAppHref } from '@/lib/utils';

export const metadata = {
  title: 'Aluminium Balcony Doors in Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Plain-English guide to heavy-duty aluminium sliding, lift-and-slide, and bi-fold balcony doors fabricated in Bommuru, Rajahmundry.',
};

const ITEM_IDS = ['aluminium-balcony-door'];

const WA_MSG = "Hello Viswakarma uPVC & Aluminium, I would like a free measurement and quote for aluminium balcony doors in Rajahmundry.";

export default function AluminiumDoorsPage() {
  const items = ITEM_IDS.map((id) => categoryGuides.find((g) => g.id === id)).filter(
    (g): g is NonNullable<typeof g> => Boolean(g)
  );

  return (
    <div className="py-12 sm:py-16 space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">ALUMINIUM DOOR SYSTEMS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight">
          Aluminium Balcony Doors
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
          Heavy-duty slim aluminium tracks hold wide and tall glass panels steadily for balconies, living-room decks, and patio openings. Read the plain-English details on options, price guide, and care below.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/aluminium/configurator">
            <Button className="font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md">
              Estimate Door Price <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <a href={formatTelHref(businessSettings.phone)}>
            <Button variant="secondary" className="font-bold flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-brand-secondary" /> Call {businessSettings.phone}
            </Button>
          </a>
          <a href={formatWhatsAppHref(businessSettings.whatsapp, WA_MSG)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-lg transition-colors">
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>

      {/* Detailed plain-English guide */}
      <div className="space-y-10">
        {items.map((item) => (
          <Card key={item.id} id={item.id} className="scroll-mt-24 overflow-hidden border-brand-border bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative border-b lg:border-b-0 lg:border-r border-brand-border bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`${item.title} — example system photo`}
                  loading="lazy"
                  className="w-full h-full aspect-[4/3] lg:aspect-auto object-cover"
                />
                <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                  {item.group}
                </span>
                <span className="absolute bottom-3 right-3 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-brand-border">
                  Example Photo
                </span>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary">{item.title}</h2>
                  <span className="self-start rounded-lg bg-brand-accent px-3 py-1.5 text-xs font-bold text-brand-accent-text">
                    {item.priceGuide}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm leading-relaxed">
                  <div className="space-y-1">
                    <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">What It Is</h3>
                    <p className="text-brand-muted">{item.whatItIs}</p>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">Where It Suits Best</h3>
                    <p className="text-brand-muted">{item.whereItSuits}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-brand-primary uppercase tracking-wider text-[11px]">Practical Benefits</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-muted">
                    {item.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-secondary flex-shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-brand-border rounded-xl p-4 text-xs">
                  <div className="space-y-1">
                    <span className="font-bold text-brand-primary block">Glass Options</span>
                    <span className="text-brand-muted leading-relaxed block">{item.options.glass}</span>
                  </div>
                  <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                    <span className="font-bold text-brand-primary block">Hardware</span>
                    <span className="text-brand-muted leading-relaxed block">{item.options.hardware}</span>
                  </div>
                  <div className="space-y-1 sm:border-l sm:border-brand-border sm:pl-3">
                    <span className="font-bold text-brand-primary block">Colour Options</span>
                    <span className="text-brand-muted leading-relaxed block">{item.options.colour}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-brand-light text-xs flex items-start gap-2 text-brand-muted">
                  <Wrench className="w-4 h-4 text-brand-secondary flex-shrink-0 mt-0.5" />
                  <span><strong className="text-brand-primary">Maintenance:</strong> {item.maintenance}</span>
                </div>
                <p className="text-[11px] text-brand-muted">
                  * {item.priceDisclaimer}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Style comparison cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-brand-border bg-white p-6 space-y-2">
          <h3 className="font-bold text-base text-brand-primary">Heavy Sliding Patio Doors</h3>
          <p className="text-xs text-brand-muted leading-relaxed">
            Best for everyday balcony access where furniture sits near the door. Two or three tracks let wide glass panels slide smoothly with a low floor track.
          </p>
          <span className="inline-block text-[11px] font-bold text-brand-accent-text bg-brand-accent px-2.5 py-0.5 rounded">
            Est. ₹650–₹950 / sq.ft*
          </span>
        </Card>
        <Card className="border-brand-border bg-white p-6 space-y-2">
          <h3 className="font-bold text-base text-brand-primary">Casement &amp; Bi-Fold Glass Doors</h3>
          <p className="text-xs text-brand-muted leading-relaxed">
            Best when you want to stack panels aside and open almost the entire balcony wall for gatherings and evening breeze.
          </p>
          <span className="inline-block text-[11px] font-bold text-brand-accent-text bg-brand-accent px-2.5 py-0.5 rounded">
            Est. ₹900–₹1,200 / sq.ft*
          </span>
        </Card>
      </div>

    </div>
  );
}
