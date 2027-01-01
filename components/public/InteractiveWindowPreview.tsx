"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  WindowSashDiagram,
  getAnimationLabel,
  getDirectionDescription,
  getWindowAnimationKind,
} from '@/components/public/WindowSashDiagram';
import { cn } from '@/lib/utils';

interface InteractiveWindowPreviewProps {
  typeId: string;
  typeName: string;
  frameColor: string;
  showMeshOverlay?: boolean;
  areaLabel?: string;
  className?: string;
}

type LoopPhase = 'opening' | 'hold-open' | 'closing' | 'hold-closed';

const OPEN_DURATION_MS = 1800; // slow 1.8s ease-in-out open
const HOLD_OPEN_MS = 1100;
const CLOSE_DURATION_MS = 1800; // slow 1.8s ease-in-out close
const HOLD_CLOSED_MS = 650;
const CYCLE_MS =
  OPEN_DURATION_MS + HOLD_OPEN_MS + CLOSE_DURATION_MS + HOLD_CLOSED_MS;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getPhaseFromElapsed(elapsed: number): { progress: number; phase: LoopPhase } {
  const t = ((elapsed % CYCLE_MS) + CYCLE_MS) % CYCLE_MS;
  if (t < OPEN_DURATION_MS) {
    return {
      progress: easeInOutCubic(t / OPEN_DURATION_MS),
      phase: 'opening',
    };
  }
  if (t < OPEN_DURATION_MS + HOLD_OPEN_MS) {
    return { progress: 1, phase: 'hold-open' };
  }
  if (t < OPEN_DURATION_MS + HOLD_OPEN_MS + CLOSE_DURATION_MS) {
    const closeT = (t - OPEN_DURATION_MS - HOLD_OPEN_MS) / CLOSE_DURATION_MS;
    return {
      progress: 1 - easeInOutCubic(closeT),
      phase: 'closing',
    };
  }
  return { progress: 0, phase: 'hold-closed' };
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function InteractiveWindowPreview({
  typeId,
  typeName,
  frameColor,
  showMeshOverlay = false,
  areaLabel,
  className,
}: InteractiveWindowPreviewProps) {
  const kind = getWindowAnimationKind(typeId);
  const animLabel = getAnimationLabel(kind);
  const directionText = getDirectionDescription(kind);
  const canAnimate = kind !== 'fixed' && kind !== 'closed';

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [userPaused, setUserPaused] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<LoopPhase>(canAnimate ? 'opening' : 'hold-closed');

  const isPlaying = canAnimate && !prefersReducedMotion && !userPaused;
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  // Continuous slow open -> hold -> close loop via rAF
  useEffect(() => {
    if (!canAnimate || !isPlaying || isScrubbing) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = Math.min(64, now - lastFrameRef.current);
      lastFrameRef.current = now;
      elapsedRef.current = (elapsedRef.current + delta) % CYCLE_MS;
      const next = getPhaseFromElapsed(elapsedRef.current);
      setProgress(next.progress);
      setPhase(next.phase);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [canAnimate, isPlaying, isScrubbing]);

  const pct = Math.round(progress * 100);

  let statusText = 'Fixed Pane';
  let statusClass = 'bg-slate-100 text-slate-700 border-slate-200';
  if (canAnimate) {
    if (pct <= 2) {
      statusText = 'Closed';
      statusClass = 'bg-slate-100 text-slate-800 border-slate-300';
    } else if (pct >= 98) {
      statusText = 'Open';
      statusClass = 'bg-emerald-50 text-emerald-800 border-emerald-300';
    } else if (isPlaying && phase === 'closing') {
      statusText = 'Closing...';
      statusClass = 'bg-amber-50 text-amber-800 border-amber-300';
    } else {
      statusText = 'Opening...';
      statusClass = 'bg-sky-50 text-sky-900 border-sky-300';
    }
  }

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value) / 100;
    setUserPaused(true);
    setIsScrubbing(true);
    setProgress(val);
    setPhase(val >= 0.98 ? 'hold-open' : val <= 0.02 ? 'hold-closed' : 'opening');
    // Sync elapsed time so pressing Play resumes naturally from scrubbed point
    elapsedRef.current = val * OPEN_DURATION_MS;
  };

  const handleSliderRelease = () => {
    setIsScrubbing(false);
  };

  const handleTogglePlay = () => {
    if (!canAnimate) return;
    if (prefersReducedMotion) {
      // Under reduced motion, toggle cleanly between 0% (closed) and 100% (open)
      setProgress((prev) => (prev >= 0.5 ? 0 : 1));
      setPhase((prev) => (prev === 'hold-open' ? 'hold-closed' : 'hold-open'));
      return;
    }
    if (userPaused) {
      setIsScrubbing(false);
      // If currently resting at 100%, resume from hold-open so it smoothly closes next
      if (progress >= 0.98) {
        elapsedRef.current = OPEN_DURATION_MS + 200;
      } else if (progress <= 0.02) {
        elapsedRef.current = 0;
      }
      setUserPaused(false);
    } else {
      setUserPaused(true);
    }
  };

  const handleReset = () => {
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    setIsScrubbing(false);
    setProgress(0);
    setPhase('hold-closed');
    setUserPaused(prefersReducedMotion);
  };

  return (
    <section
      aria-label="Interactive window opening preview"
      className={cn(
        'w-full rounded-2xl border border-brand-border bg-white shadow-sm overflow-hidden',
        className
      )}
    >
      {/* Header Bar */}
      <div className="px-4 sm:px-6 py-3 bg-brand-primary text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider truncate">
            Live Opening Preview
          </span>
          <span className="hidden sm:inline text-white/40">·</span>
          <span className="text-xs sm:text-sm font-semibold text-brand-hero-action truncate">
            {typeName}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center rounded-full bg-white/15 border border-white/25 px-2.5 py-0.5 text-[11px] font-bold text-white uppercase tracking-wide">
            {animLabel}
          </span>
          {areaLabel && (
            <span className="hidden sm:inline-flex items-center rounded-full bg-brand-hero-gold/20 border border-brand-hero-gold/40 px-2.5 py-0.5 text-[11px] font-bold text-brand-hero-action tabular-nums">
              {areaLabel}
            </span>
          )}
        </div>
      </div>

      {/* LARGE Preview Stage (min 260px tall, full width) */}
      <div
        className="relative w-full min-h-[260px] sm:min-h-[300px] px-4 py-7 sm:py-9 flex flex-col items-center justify-center overflow-hidden border-b border-brand-border"
        style={{
          background:
            'linear-gradient(180deg, #f0f6fc 0%, #f8fafc 60%, #e7eef6 100%)',
        }}
      >
        {/* Subtle top-left live state pill */}
        <div className="w-full max-w-3xl flex items-center justify-between mb-4 sm:mb-5 px-1">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold tracking-wide shadow-xs',
                statusClass
              )}
              role="status"
              aria-live="polite"
            >
              <span
                className={cn(
                  'w-2 h-2 rounded-full',
                  !canAnimate
                    ? 'bg-slate-400'
                    : pct <= 2
                      ? 'bg-slate-500'
                      : pct >= 98
                        ? 'bg-emerald-500'
                        : 'bg-sky-500'
                )}
              />
              {statusText}
            </span>
            {canAnimate && (
              <span className="text-xs font-bold text-brand-muted tabular-nums">
                {pct}% open
              </span>
            )}
          </div>

          <span className="text-[11px] sm:text-xs font-semibold text-brand-muted text-right hidden sm:inline">
            {directionText}
          </span>
        </div>

        {/* Big 3D Sash Diagram */}
        <div className="flex items-center justify-center w-full py-2">
          <WindowSashDiagram
            typeId={typeId}
            open={progress > 0.5}
            progress={progress}
            isScrubbing
            frameColor={frameColor}
            size="large"
            showMeshOverlay={showMeshOverlay}
            showArrows={canAnimate}
          />
        </div>

        <p className="mt-4 sm:hidden text-[11.5px] font-semibold text-brand-muted text-center">
          {directionText}
        </p>
      </div>

      {/* Interactive Controls Bar: Play/Pause + Drag Slider Scrub 0-100% */}
      <div className="px-4 sm:px-6 py-4 bg-brand-ivory/40 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5">
        {canAnimate ? (
          <>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-xs sm:text-sm font-extrabold transition-colors shadow-xs cursor-pointer"
                aria-label={isPlaying ? 'Pause opening animation' : 'Play opening animation'}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                title="Restart from closed"
                aria-label="Restart animation from closed"
                className="inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-xl border border-brand-border bg-white hover:bg-brand-light text-brand-primary transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 flex items-center gap-3 min-w-0">
              <span className="text-[11px] font-bold text-brand-muted whitespace-nowrap">
                Closed
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={pct}
                onChange={handleSliderChange}
                onMouseUp={handleSliderRelease}
                onTouchEnd={handleSliderRelease}
                onPointerUp={handleSliderRelease}
                aria-label="Scrub window open percentage from 0 to 100"
                className="w-full h-2.5 rounded-full appearance-none cursor-pointer accent-brand-primary bg-slate-200"
              />
              <span className="text-[11px] font-bold text-brand-primary whitespace-nowrap tabular-nums min-w-[44px] text-right">
                {pct}%
              </span>
            </div>

            {prefersReducedMotion && (
              <span className="text-[11px] font-semibold text-brand-muted shrink-0">
                Reduced motion: drag slider to inspect
              </span>
            )}
          </>
        ) : (
          <div className="flex items-center justify-between w-full gap-2 text-xs text-brand-muted font-semibold">
            <span>This architectural design is fixed (non-opening) for maximum glass view and weather sealing.</span>
            <span className="shrink-0 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
              Non-opening
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
