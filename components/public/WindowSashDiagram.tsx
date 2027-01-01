"use client";

import React from 'react';
import { cn } from '@/lib/utils';

export type WindowAnimationKind =
  | 'casement-single'
  | 'casement-double'
  | 'french'
  | 'awning'
  | 'hopper'
  | 'tilt-turn'
  | 'sliding-2'
  | 'sliding-3'
  | 'sliding-4'
  | 'sliding-5'
  | 'sliding-6'
  | 'double-hung'
  | 'fixed'
  | 'closed';

export function getWindowAnimationKind(typeId: string): WindowAnimationKind {
  switch (typeId) {
    case 'upvc-single-panel-casement':
      return 'casement-single';
    case 'upvc-double-panel-casement':
    case 'upvc-casement-window':
    case 'aluminium-casement-window':
      return 'casement-double';
    case 'upvc-french-door-window':
    case 'upvc-french-door':
      return 'french';
    case 'upvc-top-hung-window':
      return 'awning';
    case 'upvc-hopper-window':
      return 'hopper';
    case 'upvc-tilt-turn-window':
      return 'tilt-turn';
    case 'upvc-two-panel-sliding':
    case 'upvc-sliding-window':
    case 'upvc-sliding-door':
    case 'aluminium-sliding-window':
    case 'aluminium-balcony-door':
      return 'sliding-2';
    case 'upvc-three-panel-sliding':
    case 'upvc-3track-mesh-slider':
      return 'sliding-3';
    case 'upvc-four-panel-sliding':
      return 'sliding-4';
    case 'upvc-five-panel-sliding':
      return 'sliding-5';
    case 'upvc-six-panel-sliding':
      return 'sliding-6';
    case 'upvc-double-hung-window':
      return 'double-hung';
    case 'upvc-fixed-window':
    case 'upvc-floor-to-ceiling-fixed':
    case 'upvc-lunette-window':
    case 'upvc-palladian-window':
    case 'upvc-radius-window':
    case 'upvc-round-window':
    case 'upvc-arch-window':
      return 'fixed';
    default:
      return 'closed';
  }
}

export function getAnimationLabel(kind: WindowAnimationKind): string {
  switch (kind) {
    case 'casement-single':
      return 'Hinge Swing';
    case 'casement-double':
      return 'Double Swing';
    case 'french':
      return 'French Swing';
    case 'awning':
      return 'Top Tilt';
    case 'hopper':
      return 'Bottom Tilt';
    case 'tilt-turn':
      return 'Tilt & Turn';
    case 'sliding-2':
      return '2-Panel Slide';
    case 'sliding-3':
      return '3-Panel Slide';
    case 'sliding-4':
      return '4-Panel Slide';
    case 'sliding-5':
      return '5-Panel Slide';
    case 'sliding-6':
      return '6-Panel Slide';
    case 'double-hung':
      return 'Vertical Slide';
    case 'fixed':
      return 'Fixed';
    case 'closed':
      return 'Closed';
  }
}

export function getDirectionDescription(kind: WindowAnimationKind): string {
  switch (kind) {
    case 'casement-single':
      return 'Swings outward on left hinges';
    case 'casement-double':
      return 'Both sashes swing outward from center';
    case 'french':
      return 'Tall double doors swing wide outward';
    case 'awning':
      return 'Hinged at top, tilts outward from bottom';
    case 'hopper':
      return 'Hinged at bottom, tilts inward from top';
    case 'tilt-turn':
      return 'Tilts inward for ventilation or swings wide';
    case 'sliding-2':
      return 'Right panel slides left across fixed pane';
    case 'sliding-3':
      return 'Center & right panels slide horizontally on track';
    case 'sliding-4':
      return 'Center two panels part outward to sides';
    case 'sliding-5':
      return 'Inner sashes glide sideways along multi-track';
    case 'sliding-6':
      return 'Wide center panels slide apart for max opening';
    case 'double-hung':
      return 'Bottom sash glides up while top glides down';
    case 'fixed':
      return 'Non-opening fixed architectural glass pane';
    case 'closed':
      return 'Custom architectural frame profile';
  }
}

export type WindowDiagramSize = 'compact' | 'medium' | 'large';

interface WindowSashDiagramProps {
  typeId: string;
  open: boolean;
  /** Optional continuous open progress 0 (closed) to 1 (fully open). Overrides `open`. */
  progress?: number;
  /** Disables CSS transition so rAF / slider scrubbing stays crisp with zero lag. */
  isScrubbing?: boolean;
  frameColor?: string;
  compact?: boolean;
  size?: WindowDiagramSize;
  showMeshOverlay?: boolean;
  showArrows?: boolean;
  className?: string;
}

const glassFill =
  'linear-gradient(135deg, rgba(219,234,254,0.72) 0%, rgba(240,249,255,0.82) 44%, rgba(186,230,253,0.58) 100%)';

const handleBase =
  'absolute rounded-full bg-slate-700 shadow-xs pointer-events-none';

function getFrameStyle(frameColor: string) {
  const isLight =
    frameColor.toLowerCase() === '#ffffff' ||
    frameColor.toLowerCase() === '#f8fafc';
  return {
    backgroundColor: frameColor,
    borderColor: isLight ? '#64748b' : '#0f172a',
  };
}

/** Sky + sun + clouds + garden greenery revealed behind an open window */
function OpeningScenery({ isCompact }: { isCompact: boolean }) {
  return (
    <svg
      viewBox="0 0 240 180"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="48%" stopColor="#38bdf8" />
          <stop offset="72%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <linearGradient id="hillGradFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="gardenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="55%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
          <stop offset="45%" stopColor="#fde047" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="240" height="180" fill="url(#skyGrad)" />

      {/* Sun */}
      <circle cx="186" cy="42" r="34" fill="url(#sunGlow)" />
      <circle cx="186" cy="42" r="14" fill="#fef08a" opacity="0.95" />

      {/* Soft clouds */}
      {!isCompact && (
        <g fill="#ffffff" opacity="0.88">
          <ellipse cx="58" cy="46" rx="22" ry="9" />
          <ellipse cx="72" cy="40" rx="16" ry="10" />
          <ellipse cx="44" cy="48" rx="14" ry="7" />
          <ellipse cx="140" cy="64" rx="18" ry="6.5" opacity="0.72" />
          <ellipse cx="152" cy="59" rx="12" ry="7.5" opacity="0.72" />
        </g>
      )}

      {/* Distant rolling hills */}
      <path
        d="M0 124 Q55 96 115 118 T240 108 L240 180 L0 180 Z"
        fill="url(#hillGradFar)"
      />

      {/* Garden foliage bushes & trees */}
      <g fill="#15803d" opacity="0.92">
        <circle cx="28" cy="126" r="22" />
        <circle cx="54" cy="132" r="17" />
        <circle cx="208" cy="122" r="25" />
        <circle cx="182" cy="132" r="16" />
      </g>
      {!isCompact && (
        <g fill="#22c55e" opacity="0.75">
          <circle cx="24" cy="120" r="11" />
          <circle cx="204" cy="116" r="13" />
          <circle cx="52" cy="128" r="9" />
        </g>
      )}

      {/* Foreground garden lawn */}
      <path
        d="M0 138 Q120 128 240 140 L240 180 L0 180 Z"
        fill="url(#gardenGrad)"
      />

      {/* Tiny garden flowers */}
      {!isCompact && (
        <g>
          <circle cx="76" cy="156" r="2.2" fill="#fef08a" />
          <circle cx="92" cy="162" r="2" fill="#ffffff" />
          <circle cx="148" cy="158" r="2.3" fill="#fde047" />
          <circle cx="164" cy="153" r="1.9" fill="#fbcfe8" />
        </g>
      )}
    </svg>
  );
}

/** High-contrast direction arrows showing how each window sash moves */
function DirectionArrows({
  kind,
  size,
  progress,
}: {
  kind: WindowAnimationKind;
  size: WindowDiagramSize;
  progress: number;
}) {
  if (kind === 'fixed' || kind === 'closed' || size === 'compact') return null;

  const isLarge = size === 'large';
  const strokeW = isLarge ? 3.5 : 4.5;
  const opacity = 0.88 - progress * 0.2;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-40"
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 140"
        className="w-full h-full overflow-visible window-arrow-pulse drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]"
        fill="none"
      >
        <defs>
          <marker
            id={`arrowHead-${size}`}
            markerWidth="7"
            markerHeight="7"
            refX="5"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 7 3.5, 0 7" fill="#0b2541" />
          </marker>
        </defs>

        <g stroke="#0b2541" strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round">
          {kind === 'casement-single' && (
            <path
              d="M 164 70 Q 130 22 72 48"
              strokeDasharray="6 4"
              markerEnd={`url(#arrowHead-${size})`}
            />
          )}

          {(kind === 'casement-double' || kind === 'french') && (
            <>
              <path
                d="M 92 70 Q 64 26 28 48"
                strokeDasharray="5 4"
                markerEnd={`url(#arrowHead-${size})`}
              />
              <path
                d="M 108 70 Q 136 26 172 48"
                strokeDasharray="5 4"
                markerEnd={`url(#arrowHead-${size})`}
              />
            </>
          )}

          {kind === 'awning' && (
            <>
              <line
                x1="100"
                y1="62"
                x2="100"
                y2="122"
                markerEnd={`url(#arrowHead-${size})`}
              />
              <line x1="68" y1="88" x2="68" y2="118" strokeDasharray="4 4" markerEnd={`url(#arrowHead-${size})`} />
              <line x1="132" y1="88" x2="132" y2="118" strokeDasharray="4 4" markerEnd={`url(#arrowHead-${size})`} />
            </>
          )}

          {(kind === 'hopper' || kind === 'tilt-turn') && (
            <>
              <line
                x1="100"
                y1="76"
                x2="100"
                y2="20"
                markerEnd={`url(#arrowHead-${size})`}
              />
              {kind === 'tilt-turn' && (
                <path
                  d="M 152 72 Q 134 94 114 94"
                  strokeDasharray="4 3"
                  markerEnd={`url(#arrowHead-${size})`}
                />
              )}
            </>
          )}

          {(kind === 'sliding-2' || kind === 'sliding-3') && (
            <line
              x1="166"
              y1="70"
              x2="96"
              y2="70"
              markerEnd={`url(#arrowHead-${size})`}
            />
          )}

          {(kind === 'sliding-4' || kind === 'sliding-5' || kind === 'sliding-6') && (
            <>
              <line
                x1="92"
                y1="70"
                x2="38"
                y2="70"
                markerEnd={`url(#arrowHead-${size})`}
              />
              <line
                x1="108"
                y1="70"
                x2="162"
                y2="70"
                markerEnd={`url(#arrowHead-${size})`}
              />
            </>
          )}

          {kind === 'double-hung' && (
            <>
              <line
                x1="72"
                y1="30"
                x2="72"
                y2="74"
                markerEnd={`url(#arrowHead-${size})`}
              />
              <line
                x1="128"
                y1="110"
                x2="128"
                y2="66"
                markerEnd={`url(#arrowHead-${size})`}
              />
            </>
          )}
        </g>
      </svg>
    </div>
  );
}

export function WindowSashDiagram({
  typeId,
  open,
  progress,
  isScrubbing = false,
  frameColor = '#ffffff',
  compact = false,
  size,
  showMeshOverlay = false,
  showArrows,
  className,
}: WindowSashDiagramProps) {
  const resolvedSize: WindowDiagramSize = size ?? (compact ? 'compact' : 'medium');
  const isCompact = resolvedSize === 'compact';
  const isLarge = resolvedSize === 'large';
  const shouldShowArrows = showArrows ?? !isCompact;

  const kind = getWindowAnimationKind(typeId);
  const canAnimate = kind !== 'fixed' && kind !== 'closed';
  const p = canAnimate
    ? progress !== undefined
      ? Math.max(0, Math.min(1, progress))
      : open
        ? 1
        : 0
    : 0;

  const sashClass = isScrubbing ? 'window-sash-scrub' : 'window-sash';

  const frameStyle = getFrameStyle(frameColor);
  const isLightFrame =
    frameColor.toLowerCase() === '#ffffff' ||
    frameColor.toLowerCase() === '#f8fafc';
  const sashBorder = isLightFrame ? '#94a3b8' : 'rgba(15,23,42,0.6)';
  const outerPad = isCompact ? 'p-[4px]' : isLarge ? 'p-[12px]' : 'p-[5px]';

  const isTall =
    kind === 'french' ||
    typeId.includes('door') ||
    typeId === 'upvc-floor-to-ceiling-fixed';
  const isRound = typeId === 'upvc-round-window';
  const isLunette = typeId === 'upvc-lunette-window';
  const isArchTop =
    typeId === 'upvc-radius-window' ||
    typeId === 'upvc-arch-window' ||
    typeId === 'upvc-palladian-window';

  const slidingCount =
    kind === 'sliding-2'
      ? 2
      : kind === 'sliding-3'
        ? 3
        : kind === 'sliding-4'
          ? 4
          : kind === 'sliding-5'
            ? 5
            : kind === 'sliding-6'
              ? 6
              : 0;

  const sizeClasses = isCompact
    ? isTall
      ? 'w-[44px] h-[56px]'
      : 'w-[58px] h-[44px]'
    : isLarge
      ? isTall
        ? 'w-[220px] sm:w-[250px] h-[250px] sm:h-[268px]'
        : 'w-[290px] sm:w-[370px] h-[205px] sm:h-[240px]'
      : isTall
        ? 'w-[72px] h-[88px]'
        : 'w-[98px] h-[72px]';

  const perspectivePx = isCompact ? '320px' : isLarge ? '860px' : '520px';

  return (
    <div
      className={cn('relative select-none', sizeClasses, className)}
      style={{ perspective: perspectivePx }}
      data-animation-kind={kind}
      data-animation-open={p > 0.05 ? 'true' : 'false'}
      data-animation-progress={Math.round(p * 100)}
    >
      {/* Subtle 3D cast shadow on wall beneath window */}
      {isLarge && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 left-3 right-3 h-5 rounded-full blur-md transition-opacity duration-300"
          style={{
            background: 'rgba(15, 23, 42, 0.24)',
            opacity: 0.45 + p * 0.35,
          }}
        />
      )}

      {/* Outer Frame */}
      <div
        className={cn(
          'relative w-full h-full overflow-visible transition-colors duration-300',
          isLarge ? 'border-[3px] shadow-xl' : 'border-2 shadow-md',
          outerPad,
          isRound
            ? 'rounded-full'
            : isLunette
              ? 'rounded-t-full rounded-b-sm'
              : isArchTop
                ? 'rounded-t-[999px] rounded-b-sm'
                : isLarge
                  ? 'rounded-md'
                  : 'rounded-sm'
        )}
        style={{
          ...frameStyle,
          boxShadow: isLarge
            ? `0 ${8 + p * 12}px ${24 + p * 14}px rgba(11,37,65,${0.18 + p * 0.14}), inset 0 2px 6px rgba(255,255,255,0.4)`
            : undefined,
        }}
      >
        {/* Interior Reveal / Sky & Garden Opening */}
        <div
          className={cn(
            'relative w-full h-full overflow-visible',
            isRound
              ? 'rounded-full'
              : isLunette
                ? 'rounded-t-full rounded-b-[2px]'
                : isArchTop
                  ? 'rounded-t-[999px] rounded-b-[2px]'
                  : 'rounded-[2px]'
          )}
          style={{
            background: '#dbeafe',
            boxShadow:
              p > 0.02
                ? `inset 0 ${4 + p * 8}px ${10 + p * 18}px rgba(2,6,23,${0.25 + p * 0.3})`
                : 'inset 0 1px 4px rgba(15,23,42,0.16)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Clipped background scenery visible through the opening */}
          <div
            className={cn(
              'absolute inset-0 overflow-hidden',
              isRound
                ? 'rounded-full'
                : isLunette
                  ? 'rounded-t-full rounded-b-[2px]'
                  : isArchTop
                    ? 'rounded-t-[999px] rounded-b-[2px]'
                    : 'rounded-[2px]'
            )}
          >
            <OpeningScenery isCompact={isCompact} />
            {/* Inner reveal shadow rim so depth pops */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: canAnimate
                  ? `inset 0 ${3 + p * 10}px ${8 + p * 18}px rgba(15,23,42,${0.16 + p * 0.36})`
                  : 'inset 0 1px 4px rgba(15,23,42,0.12)',
              }}
            />
          </div>

          {/* Single Casement */}
          {kind === 'casement-single' && (
            <div
              className={cn(
                sashClass,
                'absolute inset-0 z-20 border-2 rounded-[2px] flex items-center justify-end'
              )}
              style={{
                borderColor: sashBorder,
                background: frameColor,
                padding: isCompact ? '2px' : isLarge ? '8px' : '3px',
                transformOrigin: 'left center',
                transform: `rotateY(${-68 * p}deg)`,
                boxShadow:
                  p > 0.02
                    ? `${Math.round(4 + 14 * p)}px ${Math.round(4 + 10 * p)}px ${Math.round(
                        10 + 22 * p
                      )}px rgba(15,23,42,${0.18 + 0.32 * p})`
                    : 'none',
              }}
            >
              <div
                className="w-full h-full rounded-[1px] border border-sky-300/80"
                style={{ background: glassFill }}
              />
              <span
                className={cn(
                  handleBase,
                  isCompact
                    ? 'right-[3px] w-[2px] h-[9px]'
                    : isLarge
                      ? 'right-[9px] w-[6px] h-[34px]'
                      : 'right-[4px] w-[3px] h-[14px]'
                )}
              />
            </div>
          )}

          {/* Double Casement & French Door Window */}
          {(kind === 'casement-double' || kind === 'french') && (
            <div
              className="relative z-20 w-full h-full grid grid-cols-2 gap-[2px]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Left Sash */}
              <div
                className={cn(sashClass, 'relative w-full h-full border-2 rounded-[2px]')}
                style={{
                  borderColor: sashBorder,
                  background: frameColor,
                  padding: isCompact ? '1.5px' : isLarge ? '7px' : '3px',
                  transformOrigin: 'left center',
                  transform: `rotateY(${-(kind === 'french' ? 68 : 62) * p}deg)`,
                  boxShadow:
                    p > 0.02
                      ? `${Math.round(4 + 12 * p)}px ${Math.round(4 + 8 * p)}px ${Math.round(
                          8 + 18 * p
                        )}px rgba(15,23,42,${0.18 + 0.3 * p})`
                      : 'none',
                }}
              >
                <div
                  className="w-full h-full border border-sky-300/80 flex flex-col justify-evenly"
                  style={{ background: glassFill }}
                >
                  {kind === 'french' && (
                    <>
                      <span className="block w-full h-[2px] bg-white/90" />
                      <span className="block w-full h-[2px] bg-white/90" />
                      {!isCompact && <span className="block w-full h-[2px] bg-white/90" />}
                    </>
                  )}
                </div>
                <span
                  className={cn(
                    handleBase,
                    'top-1/2 -translate-y-1/2',
                    isCompact
                      ? 'right-[2px] w-[2px] h-[8px]'
                      : isLarge
                        ? 'right-[8px] w-[5px] h-[28px]'
                        : 'right-[3px] w-[3px] h-[12px]'
                  )}
                />
              </div>

              {/* Right Sash */}
              <div
                className={cn(sashClass, 'relative w-full h-full border-2 rounded-[2px]')}
                style={{
                  borderColor: sashBorder,
                  background: frameColor,
                  padding: isCompact ? '1.5px' : isLarge ? '7px' : '3px',
                  transformOrigin: 'right center',
                  transform: `rotateY(${(kind === 'french' ? 68 : 62) * p}deg)`,
                  boxShadow:
                    p > 0.02
                      ? `-${Math.round(4 + 12 * p)}px ${Math.round(4 + 8 * p)}px ${Math.round(
                          8 + 18 * p
                        )}px rgba(15,23,42,${0.18 + 0.3 * p})`
                      : 'none',
                }}
              >
                <div
                  className="w-full h-full border border-sky-300/80 flex flex-col justify-evenly"
                  style={{ background: glassFill }}
                >
                  {kind === 'french' && (
                    <>
                      <span className="block w-full h-[2px] bg-white/90" />
                      <span className="block w-full h-[2px] bg-white/90" />
                      {!isCompact && <span className="block w-full h-[2px] bg-white/90" />}
                    </>
                  )}
                </div>
                <span
                  className={cn(
                    handleBase,
                    'top-1/2 -translate-y-1/2',
                    isCompact
                      ? 'left-[2px] w-[2px] h-[8px]'
                      : isLarge
                        ? 'left-[8px] w-[5px] h-[28px]'
                        : 'left-[3px] w-[3px] h-[12px]'
                  )}
                />
              </div>
            </div>
          )}

          {/* Awning (top-hinged tilt out) */}
          {kind === 'awning' && (
            <div
              className={cn(sashClass, 'absolute inset-0 z-20 border-2 rounded-[2px]')}
              style={{
                borderColor: sashBorder,
                background: frameColor,
                padding: isCompact ? '2px' : isLarge ? '8px' : '3px',
                transformOrigin: 'center top',
                transform: `rotateX(${-48 * p}deg)`,
                boxShadow:
                  p > 0.02
                    ? `0 ${Math.round(6 + 18 * p)}px ${Math.round(12 + 24 * p)}px rgba(15,23,42,${
                        0.2 + 0.3 * p
                      })`
                    : 'none',
              }}
            >
              <div
                className="w-full h-full rounded-[1px] border border-sky-300/80"
                style={{ background: glassFill }}
              />
              <span
                className={cn(
                  handleBase,
                  'left-1/2 -translate-x-1/2',
                  isCompact
                    ? 'bottom-[2px] w-[9px] h-[2px]'
                    : isLarge
                      ? 'bottom-[8px] w-[34px] h-[5px]'
                      : 'bottom-[3px] w-[14px] h-[3px]'
                )}
              />
            </div>
          )}

          {/* Hopper & Tilt-Turn (bottom-hinged tilt in) */}
          {(kind === 'hopper' || kind === 'tilt-turn') && (
            <div
              className={cn(sashClass, 'absolute inset-0 z-20 border-2 rounded-[2px]')}
              style={{
                borderColor: sashBorder,
                background: frameColor,
                padding: isCompact ? '2px' : isLarge ? '8px' : '3px',
                transformOrigin: 'center bottom',
                transform: `rotateX(${(kind === 'hopper' ? 48 : 40) * p}deg)`,
                boxShadow:
                  p > 0.02
                    ? `0 -${Math.round(5 + 14 * p)}px ${Math.round(10 + 22 * p)}px rgba(15,23,42,${
                        0.18 + 0.3 * p
                      })`
                    : 'none',
              }}
            >
              <div
                className="w-full h-full rounded-[1px] border border-sky-300/80"
                style={{ background: glassFill }}
              />
              <span
                className={cn(
                  handleBase,
                  kind === 'tilt-turn'
                    ? 'top-1/2 -translate-y-1/2'
                    : 'left-1/2 -translate-x-1/2',
                  kind === 'tilt-turn'
                    ? isCompact
                      ? 'right-[2px] w-[2px] h-[8px]'
                      : isLarge
                        ? 'right-[8px] w-[6px] h-[32px]'
                        : 'right-[3px] w-[3px] h-[12px]'
                    : isCompact
                      ? 'top-[2px] w-[9px] h-[2px]'
                      : isLarge
                        ? 'top-[8px] w-[34px] h-[5px]'
                        : 'top-[3px] w-[14px] h-[3px]'
                )}
              />
            </div>
          )}

          {/* Sliding 2 / 3 / 4 / 5 / 6 Panels (translateX) */}
          {slidingCount > 0 && (
            <div className="relative z-20 w-full h-full overflow-hidden rounded-[2px]">
              {Array.from({ length: slidingCount }).map((_, idx) => {
                const widthPct = 100 / slidingCount;
                const leftPct = idx * widthPct;
                let maxTx = 0;
                if (slidingCount === 2 && idx === 1) maxTx = -72;
                if (slidingCount === 3 && idx === 1) maxTx = -74;
                if (slidingCount === 3 && idx === 2) maxTx = -38;
                if (slidingCount === 4 && idx === 1) maxTx = -78;
                if (slidingCount === 4 && idx === 2) maxTx = 78;
                if (slidingCount === 5 && (idx === 1 || idx === 3))
                  maxTx = idx === 1 ? -70 : 70;
                if (slidingCount === 6 && idx === 2) maxTx = -80;
                if (slidingCount === 6 && idx === 3) maxTx = 80;

                const txPct = maxTx * p;
                const isMoving = maxTx !== 0;

                return (
                  <div
                    key={idx}
                    className={cn(sashClass, 'absolute top-0 bottom-0 border-2 rounded-[1px]')}
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      borderColor: sashBorder,
                      background: frameColor,
                      padding: isCompact ? '1.5px' : isLarge ? '6px' : '2.5px',
                      zIndex: isMoving ? 20 + idx : 5 + idx,
                      transform: `translateX(${txPct}%)`,
                      boxShadow:
                        isMoving && p > 0.02
                          ? `0 6px ${Math.round(10 + 14 * p)}px rgba(15,23,42,${
                              0.18 + 0.25 * p
                            })`
                          : 'none',
                    }}
                  >
                    <div
                      className="w-full h-full border border-sky-300/80"
                      style={{ background: glassFill }}
                    />
                    {idx === 1 ||
                    (slidingCount >= 4 && idx === Math.floor(slidingCount / 2)) ? (
                      <span
                        className={cn(
                          handleBase,
                          'top-1/2 -translate-y-1/2',
                          isCompact
                            ? 'left-[1.5px] w-[1.5px] h-[7px]'
                            : isLarge
                              ? 'left-[6px] w-[4px] h-[26px]'
                              : 'left-[2px] w-[2.5px] h-[11px]'
                        )}
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}

          {/* Double-Hung (vertical translateY) */}
          {kind === 'double-hung' && (
            <div className="relative z-20 w-full h-full overflow-hidden rounded-[2px]">
              {/* Top sash */}
              <div
                className={cn(
                  sashClass,
                  'absolute left-0 right-0 top-0 h-[52%] border-2 rounded-[1px]'
                )}
                style={{
                  borderColor: sashBorder,
                  background: frameColor,
                  padding: isCompact ? '1.5px' : isLarge ? '6px' : '2.5px',
                  zIndex: 10,
                  transform: `translateY(${36 * p}%)`,
                }}
              >
                <div
                  className="w-full h-full border border-sky-300/80"
                  style={{ background: glassFill }}
                />
              </div>
              {/* Bottom sash */}
              <div
                className={cn(
                  sashClass,
                  'absolute left-0 right-0 bottom-0 h-[52%] border-2 rounded-[1px]'
                )}
                style={{
                  borderColor: sashBorder,
                  background: frameColor,
                  padding: isCompact ? '1.5px' : isLarge ? '6px' : '2.5px',
                  zIndex: 20,
                  transform: `translateY(${-52 * p}%)`,
                  boxShadow:
                    p > 0.02
                      ? `0 -6px ${Math.round(10 + 14 * p)}px rgba(15,23,42,${
                          0.18 + 0.25 * p
                        })`
                      : 'none',
                }}
              >
                <div
                  className="w-full h-full border border-sky-300/80"
                  style={{ background: glassFill }}
                />
                <span
                  className={cn(
                    handleBase,
                    'left-1/2 -translate-x-1/2',
                    isCompact
                      ? 'top-[2px] w-[8px] h-[1.5px]'
                      : isLarge
                        ? 'top-[6px] w-[28px] h-[4px]'
                        : 'top-[3px] w-[12px] h-[2px]'
                  )}
                />
              </div>
            </div>
          )}

          {/* Fixed & Closed (architectural shapes stay closed, no warp) */}
          {(kind === 'fixed' || kind === 'closed') && (
            <div
              className={cn(
                'relative z-20 w-full h-full border overflow-hidden',
                isRound
                  ? 'rounded-full'
                  : isLunette
                    ? 'rounded-t-full rounded-b-[1px]'
                    : isArchTop
                      ? 'rounded-t-[999px] rounded-b-[1px]'
                      : 'rounded-[1px]'
              )}
              style={{
                borderColor: sashBorder,
                background: glassFill,
              }}
            >
              {typeId === 'upvc-bay-window' ||
              typeId === 'upvc-bow-window' ||
              typeId === 'upvc-oriel-window' ? (
                <div
                  className="w-full h-full grid grid-cols-3 divide-x-2"
                  style={{ borderColor: frameColor }}
                >
                  <div className="bg-sky-100/35" />
                  <div className="bg-white/25" />
                  <div className="bg-sky-100/35" />
                </div>
              ) : typeId === 'upvc-palladian-window' ? (
                <div
                  className="w-full h-full grid grid-cols-4 divide-x-2"
                  style={{ borderColor: frameColor }}
                >
                  <div
                    className="mt-[30%] bg-sky-100/45 border-t-2"
                    style={{ borderColor: frameColor }}
                  />
                  <div className="col-span-2 bg-white/25" />
                  <div
                    className="mt-[30%] bg-sky-100/45 border-t-2"
                    style={{ borderColor: frameColor }}
                  />
                </div>
              ) : isLunette ? (
                <svg viewBox="0 0 100 60" className="w-full h-full" aria-hidden="true">
                  <line x1="50" y1="60" x2="10" y2="25" stroke={frameColor} strokeWidth="2.5" />
                  <line x1="50" y1="60" x2="32" y2="8" stroke={frameColor} strokeWidth="2.5" />
                  <line x1="50" y1="60" x2="50" y2="2" stroke={frameColor} strokeWidth="2.5" />
                  <line x1="50" y1="60" x2="68" y2="8" stroke={frameColor} strokeWidth="2.5" />
                  <line x1="50" y1="60" x2="90" y2="25" stroke={frameColor} strokeWidth="2.5" />
                </svg>
              ) : typeId === 'upvc-center-pivot-window' ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  <span className="block w-full h-[2px] border-t border-dashed border-slate-500/70" />
                  <span
                    className={cn(
                      'absolute left-0 w-1.5 h-1.5 rounded-full bg-slate-600',
                      isCompact ? '-ml-[2px]' : '-ml-[3px]'
                    )}
                  />
                  <span
                    className={cn(
                      'absolute right-0 w-1.5 h-1.5 rounded-full bg-slate-600',
                      isCompact ? '-mr-[2px]' : '-mr-[3px]'
                    )}
                  />
                </div>
              ) : typeId === 'upvc-cottage-window' ? (
                <div className="w-full h-full flex flex-col">
                  <div
                    className="h-[36%] border-b-2 grid grid-cols-2 divide-x divide-white/80"
                    style={{ borderColor: frameColor }}
                  />
                  <div className="flex-1 bg-sky-100/35" />
                </div>
              ) : typeId === 'upvc-georgian-bar-window' ? (
                <div className="w-full h-full grid grid-cols-3 grid-rows-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="border border-white/80" />
                  ))}
                </div>
              ) : typeId === 'upvc-radius-window' || typeId === 'upvc-arch-window' ? (
                <div className="w-full h-full flex flex-col">
                  <div
                    className="h-[42%] border-b-2"
                    style={{ borderColor: frameColor }}
                  />
                  <div className="flex-1 bg-sky-100/30" />
                </div>
              ) : (
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-45" aria-hidden="true">
                  <line x1="15" y1="85" x2="85" y2="15" stroke="#ffffff" strokeWidth="4" />
                  <line x1="35" y1="85" x2="85" y2="35" stroke="#ffffff" strokeWidth="2" />
                </svg>
              )}
            </div>
          )}

          {/* Optional mesh texture */}
          {showMeshOverlay && !isRound && !isLunette && (
            <div
              className="pointer-events-none absolute inset-0 z-30 opacity-28"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
                backgroundSize: isCompact ? '4px 4px' : isLarge ? '7px 7px' : '5px 5px',
              }}
            />
          )}

          {/* Movement Direction Arrows placed outside preserve-3d wrapper below */}
        </div>

        {shouldShowArrows && (
          <DirectionArrows kind={kind} size={resolvedSize} progress={p} />
        )}
      </div>
    </div>
  );
}
