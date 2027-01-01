"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Award, ArrowRight, MessageSquare, ChevronDown } from 'lucide-react';
import { businessSettings } from '@/lib/data/business';
import { formatWhatsAppHref } from '@/lib/utils';

const MOBILE_WA_MESSAGE =
  'Hello Viswakarma uPVC & Aluminium, I would like a free site measurement and quote in Rajahmundry.';

export default function MobileHero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    let raf = 0;
    let target = 0;
    let progress = 0;
    let requested = -1;
    let last = 0;

    const tick = (now: number) => {
      if (mq.matches) {
        const video = videoRef.current;
        const dt = last ? Math.min(now - last, 64) : 16;
        last = now;
        progress += (target - progress) * (1 - Math.exp(-dt / 58));
        if (Math.abs(target - progress) < 0.0005) progress = target;
        if (video && video.duration) {
          const ease = progress * progress * (3 - 2 * progress);
          video.style.transform = `scale(${1 + 0.08 * ease})`;
          if (!video.seeking && video.readyState) {
            const end = Math.max(0, Math.round(video.duration * 24) - 1);
            const frame = Math.round(progress * end);
            if (requested !== frame) {
              requested = frame;
              video.currentTime = frame === 0 ? 0 : (frame + 0.25) / 24;
            }
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!mq.matches) return;
      const hero = heroRef.current;
      const video = videoRef.current;
      if (!hero || !video || !video.duration) return;
      const total = Math.max(1, hero.offsetHeight - window.innerHeight + 80);
      target = Math.min(1, Math.max(0, window.scrollY / total));
    };

    onScroll();
    raf = requestAnimationFrame(tick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative md:hidden h-[160vh] -mt-0"
      aria-label="Mobile hero"
    >
      <div className="sticky top-20 h-[calc(100svh-5rem)] w-full overflow-hidden bg-slate-950">
        {/* Full-screen portrait video (scrubbed on scroll) */}
        <video
          ref={videoRef}
          poster="/door/portrait.jpg"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label="Sliding door opening"
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        >
          <source src="/door/portrait.mp4" type="video/mp4" />
        </video>

        {/* Subtle top scrim + strong bottom gradient for readable thumb-zone copy */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(7,31,56,0.28) 0%, rgba(7,31,56,0.05) 36%, rgba(7,31,56,0.68) 68%, rgba(7,31,56,0.92) 100%)',
          }}
        />

        {/* Bottom-third thumb zone content, cleared above StickyMobileCta */}
        <div className="relative z-10 h-full flex flex-col justify-end px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent/95 px-3 py-1 text-[11px] font-bold text-brand-accent-text shadow-xs">
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Since 1996 · Bommuru
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/85">
                Scroll <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>

            <h1 className="text-[28px] leading-[1.12] font-extrabold tracking-tight text-white drop-shadow-sm">
              uPVC &amp; Aluminium <span className="text-[#f0c975]">Windows &amp; Doors</span>
            </h1>

            <p className="text-[13px] leading-snug text-slate-100/90 max-w-xs">
              Rajahmundry workshop · Free site measurement &amp; written quote.
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                href="/catalogue"
                className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-secondary hover:bg-brand-secondary-hover text-white px-4 py-3 text-sm font-bold shadow-md active:scale-[0.99] transition-all"
              >
                Catalogue <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <a
                href={formatWhatsAppHref(businessSettings.whatsapp, MOBILE_WA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 text-sm font-bold shadow-md active:scale-[0.99] transition-all"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
