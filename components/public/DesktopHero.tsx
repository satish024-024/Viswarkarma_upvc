"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { MessageCircle, ArrowDown } from 'lucide-react';
import { businessSettings } from '@/lib/data/business';
import { formatWhatsAppHref } from '@/lib/utils';

const SITE_VISIT_WA_MESSAGE =
  "Hello Viswakarma, I'd like to arrange a site visit for my home in Rajahmundry. Please let me know a convenient time.";

type NetworkConnection = { saveData?: boolean };

function subscribeVideoEligibility(callback: () => void) {
  const mqWidth = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
  const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  mqWidth.addEventListener('change', callback);
  mqMotion.addEventListener('change', callback);
  return () => {
    mqWidth.removeEventListener('change', callback);
    mqMotion.removeEventListener('change', callback);
  };
}

function getVideoEligibilitySnapshot() {
  const wideFinePointer = window.matchMedia(
    '(min-width: 1024px) and (pointer: fine)'
  ).matches;
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const conn = (navigator as Navigator & { connection?: NetworkConnection })
    .connection;
  const saveData = Boolean(conn?.saveData);
  return wideFinePointer && !reducedMotion && !saveData;
}

function getVideoEligibilityServerSnapshot() {
  return false;
}

/**
 * Desktop-only (>=1024px, fine pointer) door-opening hero.
 * Never mounts a <video> or attaches a video source on mobile, touch-first tablets,
 * reduced-motion users, or data-saver sessions.
 */
export default function DesktopHero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const eligibleForVideo = useSyncExternalStore(
    subscribeVideoEligibility,
    getVideoEligibilitySnapshot,
    getVideoEligibilityServerSnapshot
  );
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Scroll-scrub the mounted desktop video across the hero travel distance.
  const scrubEnabled = eligibleForVideo && videoReady && !videoFailed;

  useEffect(() => {
    if (!scrubEnabled) return;

    const video = videoRef.current;
    const hero = heroRef.current;
    if (!video || !hero) return;

    let rafId = 0;
    let inView = true;
    let targetProgress = 0;
    let currentProgress = 0;
    let queuedTime: number | null = null;
    let lastFrameTime = 0;

    const computeTarget = () => {
      const rect = hero.getBoundingClientRect();
      const travel = Math.max(1, hero.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, -rect.top);
      targetProgress = Math.min(1, Math.max(0, scrolled / travel));
    };

    const flushSeek = (desiredTime: number) => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      const clamped = Math.min(
        Math.max(0, desiredTime),
        Math.max(0, video.duration - 0.04)
      );
      if (Math.abs(video.currentTime - clamped) < 0.015) return;

      if (video.seeking) {
        queuedTime = clamped;
        return;
      }

      try {
        video.currentTime = clamped;
      } catch {
        // Ignore transient seek errors if media is resetting
      }
    };

    const onSeeked = () => {
      if (queuedTime !== null && inView) {
        const next = queuedTime;
        queuedTime = null;
        flushSeek(next);
      }
    };

    const step = (now: number) => {
      if (!inView) {
        rafId = 0;
        return;
      }

      const dt = lastFrameTime ? Math.min(now - lastFrameTime, 64) : 16;
      lastFrameTime = now;

      const lerp = 1 - Math.exp(-dt / 70);
      currentProgress += (targetProgress - currentProgress) * lerp;
      if (Math.abs(targetProgress - currentProgress) < 0.001) {
        currentProgress = targetProgress;
      }

      // Subtle camera push (1.0 -> 1.045) for cinematic depth
      const ease = currentProgress * currentProgress * (3 - 2 * currentProgress);
      video.style.transform = `scale(${1 + 0.045 * ease})`;

      if (Number.isFinite(video.duration) && video.duration > 0) {
        // Verified frame direction: t=0 is closed, t=duration is wide open
        flushSeek(currentProgress * video.duration);
      }

      if (Math.abs(targetProgress - currentProgress) >= 0.001 || video.seeking) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    };

    const scheduleStep = () => {
      if (!inView) return;
      if (!rafId) {
        lastFrameTime = 0;
        rafId = requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      computeTarget();
      scheduleStep();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inView = Boolean(entry?.isIntersecting);
        if (inView) {
          computeTarget();
          scheduleStep();
        }
      },
      { threshold: 0 }
    );

    observer.observe(hero);
    video.addEventListener('seeked', onSeeked);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    computeTarget();
    scheduleStep();

    return () => {
      observer.disconnect();
      video.removeEventListener('seeked', onSeeked);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      video.style.transform = '';
    };
  }, [scrubEnabled]);

  const handleVideoLoadedMetadata = () => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      setVideoFailed(false);
      setVideoReady(true);
    }
  };

  const handleVideoError = () => {
    setVideoFailed(true);
    setVideoReady(false);
  };

  return (
    <section
      id="hero-section"
      ref={heroRef}
      aria-label="Viswakarma uPVC and Aluminium hero"
      className={
        scrubEnabled
          ? 'hidden lg:block relative h-[175vh] bg-[#081726]'
          : 'hidden lg:block relative h-screen min-h-[640px] max-h-[1080px] bg-[#081726]'
      }
    >
      <div className="sticky top-0 h-screen min-h-[640px] max-h-[1080px] w-full overflow-hidden">
        {/* Static poster matching frame zero (always available on first paint) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/door/wide.jpg"
          alt="Wide sliding glass doors opening onto a sunlit garden"
          className="absolute inset-0 h-full w-full object-cover object-[66%_center]"
        />

        {/* Video is ONLY mounted when desktop eligibility passes */}
        {eligibleForVideo && !videoFailed && (
          <video
            ref={videoRef}
            poster="/door/wide.jpg"
            muted
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-hidden="true"
            onLoadedMetadata={handleVideoLoadedMetadata}
            onError={handleVideoError}
            className="absolute inset-0 h-full w-full object-cover object-[66%_center] origin-[66%_45%] will-change-transform"
          >
            <source src="/door/wide.mp4" type="video/mp4" />
          </video>
        )}

        {/* Left scrim limited to the copy region for crisp WCAG contrast on bright frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,18,32,0.94) 0%, rgba(7,23,40,0.86) 33%, rgba(7,23,40,0.46) 47%, rgba(7,23,40,0.06) 64%, rgba(7,23,40,0) 100%)',
          }}
        />
        {/* Soft top ceiling scrim so transparent header stays sharp over bright frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,18,32,0.78) 0%, rgba(6,18,32,0.34) 17%, rgba(6,18,32,0) 34%)',
          }}
        />
        {/* Subtle bottom-left vignette for scroll hint legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgba(6,18,32,0.58) 0%, rgba(6,18,32,0) 24%)',
          }}
        />

        {/* Copy region (left 44-48% inside centered 1440px container) */}
        <div className="relative z-10 h-full w-full max-w-[1440px] mx-auto px-[5%] flex flex-col justify-between pt-[112px] pb-9">
          <div className="my-auto max-w-[52%] min-w-[440px] space-y-6">
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand-ivory/90">
              Rajahmundry &middot; Since 1996
            </p>

            <h1 className="font-serif font-normal text-brand-ivory leading-[1.15] tracking-[-0.015em] text-[clamp(2.55rem,3.65vw,3.55rem)]">
              <span className="block lg:whitespace-nowrap">Windows &amp; doors,</span>
              <span className="block italic text-brand-hero-gold lg:whitespace-nowrap">
                fitted to your home.
              </span>
            </h1>

            <p className="text-[clamp(1rem,1.25vw,1.2rem)] leading-[1.55] text-brand-ivory/90 max-w-[44ch]">
              We measure and install uPVC and aluminium windows and doors across
              Rajahmundry.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={formatWhatsAppHref(
                  businessSettings.whatsapp,
                  SITE_VISIT_WA_MESSAGE
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-[10px] bg-brand-hero-action hover:bg-[#f8dca0] text-brand-primary text-[16px] font-bold shadow-sm transition-colors duration-150"
              >
                <MessageCircle className="w-[19px] h-[19px] shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Request a site visit</span>
              </a>

              <a
                href="#estimate"
                className="inline-flex items-center gap-2 min-h-[44px] text-[16px] font-medium text-brand-ivory hover:text-brand-hero-gold transition-colors duration-150 group"
              >
                <span className="border-b border-brand-ivory/75 pb-0.5 group-hover:border-brand-hero-gold">
                  Estimate cost
                </span>
                <ArrowDown
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Scroll cue — strictly shown only when scroll scrub is enabled and playable */}
          <div className="min-h-[24px]">
            {scrubEnabled && (
              <p className="inline-flex items-center gap-2 text-[14px] font-medium text-brand-ivory/90">
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
                <span>Scroll to open the doors</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
