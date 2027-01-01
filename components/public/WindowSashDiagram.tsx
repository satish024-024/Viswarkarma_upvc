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

interface WindowSashDiagramProps {
  typeId: string;
  open: boolean;
  frameColor?: string;
  compact?: boolean;
  showMeshOverlay?: boolean;
  className?: string;
}

const glassFill =
  'linear-gradient(135deg, rgba(219,234,254,0.88) 0%, rgba(239,246,255,0.95) 45%, rgba(191,219,254,0.72) 100%)';

const handleBase =
  'absolute rounded-full bg-slate-600/90 shadow-xs pointer-events-none';

function getFrameStyle(frameColor: string) {
  const isLight =
    frameColor.toLowerCase() === '#ffffff' ||
    frameColor.toLowerCase() === '#f8fafc';
  return {
    backgroundColor: frameColor,
    borderColor: isLight ? '#94a3b8' : '#1e293b',
  };
}

export function WindowSashDiagram({
  typeId,
  open,
  frameColor = '#ffffff',
  compact = false,
  showMeshOverlay = false,
  className,
}: WindowSashDiagramProps) {
  const kind = getWindowAnimationKind(typeId);
  const frameStyle = getFrameStyle(frameColor);
  const isLightFrame =
    frameColor.toLowerCase() === '#ffffff' ||
    frameColor.toLowerCase() === '#f8fafc';
  const sashBorder = isLightFrame ? '#cbd5e1' : 'rgba(15,23,42,0.45)';
  const outerPad = compact ? 'p-[4px]' : 'p-[8px]';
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

  return (
    <div
      className={cn(
        'relative select-none',
        compact
          ? isTall
            ? 'w-[42px] h-[54px]'
            : 'w-[56px] h-[44px]'
          : isTall
            ? 'w-[144px] h-[196px]'
            : 'w-[208px] h-[156px]',
        className
      )}
      style={{ perspective: compact ? '260px' : '640px' }}
      data-animation-kind={kind}
      data-animation-open={open ? 'true' : 'false'}
    >
      {/* Outer Frame */}
      <div
        className={cn(
          'relative w-full h-full border-2 shadow-sm overflow-visible transition-colors duration-300',
          outerPad,
          isRound
            ? 'rounded-full'
            : isLunette
              ? 'rounded-t-full rounded-b-sm'
              : isArchTop
                ? 'rounded-t-[999px] rounded-b-sm'
                : 'rounded-sm'
        )}
        style={frameStyle}
      >
        {/* Interior Reveal / Dark Opening */}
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
            background:
              open && kind !== 'fixed' && kind !== 'closed'
                ? 'linear-gradient(180deg, #0f172a 0%, #1e293b 55%, #334155 100%)'
                : '#dbeafe',
            boxShadow:
              open && kind !== 'fixed' && kind !== 'closed'
                ? 'inset 0 4px 14px rgba(2,6,23,0.45)'
                : 'inset 0 1px 4px rgba(15,23,42,0.12)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Single Casement */}
          {kind === 'casement-single' && (
            <div
              className="window-sash absolute inset-0 border-2 rounded-[2px] flex items-center justify-end"
              style={{
                borderColor: sashBorder,
                background: frameColor,
                padding: compact ? '2px' : '4px',
                transformOrigin: 'left center',
                transform: open ? 'rotateY(-58deg)' : 'rotateY(0deg)',
                boxShadow: open ? '8px 4px 18px rgba(15,23,42,0.35)' : 'none',
              }}
            >
              <div
                className="w-full h-full rounded-[1px] border border-sky-300/60"
                style={{ background: glassFill }}
              />
              <span
                className={cn(
                  handleBase,
                  compact ? 'right-[3px] w-[2px] h-[9px]' : 'right-[5px] w-[4px] h-[20px]'
                )}
              />
            </div>
          )}

          {/* Double Casement & French Door Window */}
          {(kind === 'casement-double' || kind === 'french') && (
            <div
              className="relative w-full h-full grid grid-cols-2 gap-[2px]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Left Sash */}
              <div
                className="window-sash relative w-full h-full border-2 rounded-[1px]"
                style={{
                  borderColor: sashBorder,
                  background: frameColor,
                  padding: compact ? '1.5px' : '4px',
                  transformOrigin: 'left center',
                  transform: open
                    ? `rotateY(${kind === 'french' ? '-56deg' : '-50deg'})`
                    : 'rotateY(0deg)',
                  boxShadow: open ? '6px 4px 14px rgba(15,23,42,0.32)' : 'none',
                }}
              >
                <div
                  className="w-full h-full border border-sky-300/60 flex flex-col justify-evenly"
                  style={{ background: glassFill }}
                >
                  {kind === 'french' && (
                    <>
                      <span className="block w-full h-[1.5px] bg-white/80" />
                      <span className="block w-full h-[1.5px] bg-white/80" />
                      {!compact && <span className="block w-full h-[1.5px] bg-white/80" />}
                    </>
                  )}
                </div>
                <span
                  className={cn(
                    handleBase,
                    'top-1/2 -translate-y-1/2',
                    compact ? 'right-[2px] w-[2px] h-[8px]' : 'right-[4px] w-[3px] h-[18px]'
                  )}
                />
              </div>

              {/* Right Sash */}
              <div
                className="window-sash relative w-full h-full border-2 rounded-[1px]"
                style={{
                  borderColor: sashBorder,
                  background: frameColor,
                  padding: compact ? '1.5px' : '4px',
                  transformOrigin: 'right center',
                  transform: open
                    ? `rotateY(${kind === 'french' ? '56deg' : '50deg'})`
                    : 'rotateY(0deg)',
                  boxShadow: open ? '-6px 4px 14px rgba(15,23,42,0.32)' : 'none',
                }}
              >
                <div
                  className="w-full h-full border border-sky-300/60 flex flex-col justify-evenly"
                  style={{ background: glassFill }}
                >
                  {kind === 'french' && (
                    <>
                      <span className="block w-full h-[1.5px] bg-white/80" />
                      <span className="block w-full h-[1.5px] bg-white/80" />
                      {!compact && <span className="block w-full h-[1.5px] bg-white/80" />}
                    </>
                  )}
                </div>
                <span
                  className={cn(
                    handleBase,
                    'top-1/2 -translate-y-1/2',
                    compact ? 'left-[2px] w-[2px] h-[8px]' : 'left-[4px] w-[3px] h-[18px]'
                  )}
                />
              </div>
            </div>
          )}

          {/* Awning (top-hinged tilt out) */}
          {kind === 'awning' && (
            <div
              className="window-sash absolute inset-0 border-2 rounded-[2px]"
              style={{
                borderColor: sashBorder,
                background: frameColor,
                padding: compact ? '2px' : '4px',
                transformOrigin: 'center top',
                transform: open ? 'rotateX(-38deg)' : 'rotateX(0deg)',
                boxShadow: open ? '0 10px 18px rgba(15,23,42,0.35)' : 'none',
              }}
            >
              <div
                className="w-full h-full rounded-[1px] border border-sky-300/60"
                style={{ background: glassFill }}
              />
              <span
                className={cn(
                  handleBase,
                  'left-1/2 -translate-x-1/2',
                  compact ? 'bottom-[2px] w-[9px] h-[2px]' : 'bottom-[4px] w-[20px] h-[3.5px]'
                )}
              />
            </div>
          )}

          {/* Hopper & Tilt-Turn (bottom-hinged tilt in) */}
          {(kind === 'hopper' || kind === 'tilt-turn') && (
            <div
              className="window-sash absolute inset-0 border-2 rounded-[2px]"
              style={{
                borderColor: sashBorder,
                background: frameColor,
                padding: compact ? '2px' : '4px',
                transformOrigin: 'center bottom',
                transform: open
                  ? `rotateX(${kind === 'hopper' ? '38deg' : '30deg'})`
                  : 'rotateX(0deg)',
                boxShadow: open ? '0 -8px 18px rgba(15,23,42,0.32)' : 'none',
              }}
            >
              <div
                className="w-full h-full rounded-[1px] border border-sky-300/60"
                style={{ background: glassFill }}
              />
              <span
                className={cn(
                  handleBase,
                  kind === 'tilt-turn' ? 'top-1/2 -translate-y-1/2' : 'left-1/2 -translate-x-1/2',
                  kind === 'tilt-turn'
                    ? compact
                      ? 'right-[2px] w-[2px] h-[8px]'
                      : 'right-[4px] w-[3.5px] h-[18px]'
                    : compact
                      ? 'top-[2px] w-[9px] h-[2px]'
                      : 'top-[4px] w-[20px] h-[3.5px]'
                )}
              />
            </div>
          )}

          {/* Sliding 2 / 3 / 4 / 5 / 6 Panels (translateX) */}
          {slidingCount > 0 && (
            <div className="relative w-full h-full overflow-hidden rounded-[2px]">
              {Array.from({ length: slidingCount }).map((_, idx) => {
                const widthPct = 100 / slidingCount;
                const leftPct = idx * widthPct;
                let tx = '0%';
                if (open) {
                  if (slidingCount === 2 && idx === 1) tx = '-62%';
                  if (slidingCount === 3 && idx === 1) tx = '-68%';
                  if (slidingCount === 3 && idx === 2) tx = '-32%';
                  if (slidingCount === 4 && idx === 1) tx = '-72%';
                  if (slidingCount === 4 && idx === 2) tx = '72%';
                  if (slidingCount === 5 && (idx === 1 || idx === 3)) tx = idx === 1 ? '-64%' : '64%';
                  if (slidingCount === 6 && idx === 2) tx = '-76%';
                  if (slidingCount === 6 && idx === 3) tx = '76%';
                }
                const isMoving = tx !== '0%';
                return (
                  <div
                    key={idx}
                    className="window-sash absolute top-0 bottom-0 border rounded-[1px]"
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      borderColor: sashBorder,
                      background: frameColor,
                      padding: compact ? '1.5px' : '3px',
                      zIndex: isMoving ? 20 + idx : 5 + idx,
                      transform: `translateX(${tx})`,
                      boxShadow:
                        open && isMoving
                          ? '0 4px 12px rgba(15,23,42,0.28)'
                          : 'none',
                    }}
                  >
                    <div
                      className="w-full h-full border border-sky-300/60"
                      style={{ background: glassFill }}
                    />
                    {idx === 1 || (slidingCount >= 4 && idx === Math.floor(slidingCount / 2)) ? (
                      <span
                        className={cn(
                          handleBase,
                          'top-1/2 -translate-y-1/2',
                          compact
                            ? 'left-[1.5px] w-[1.5px] h-[7px]'
                            : 'left-[3px] w-[2.5px] h-[15px]'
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
            <div className="relative w-full h-full overflow-hidden rounded-[2px]">
              {/* Top sash */}
              <div
                className="window-sash absolute left-0 right-0 top-0 h-[52%] border-2 rounded-[1px]"
                style={{
                  borderColor: sashBorder,
                  background: frameColor,
                  padding: compact ? '1.5px' : '3px',
                  zIndex: 10,
                  transform: open ? 'translateY(30%)' : 'translateY(0%)',
                }}
              >
                <div
                  className="w-full h-full border border-sky-300/60"
                  style={{ background: glassFill }}
                />
              </div>
              {/* Bottom sash */}
              <div
                className="window-sash absolute left-0 right-0 bottom-0 h-[52%] border-2 rounded-[1px]"
                style={{
                  borderColor: sashBorder,
                  background: frameColor,
                  padding: compact ? '1.5px' : '3px',
                  zIndex: 20,
                  transform: open ? 'translateY(-44%)' : 'translateY(0%)',
                  boxShadow: open ? '0 -4px 12px rgba(15,23,42,0.28)' : 'none',
                }}
              >
                <div
                  className="w-full h-full border border-sky-300/60"
                  style={{ background: glassFill }}
                />
                <span
                  className={cn(
                    handleBase,
                    'left-1/2 -translate-x-1/2',
                    compact ? 'top-[2px] w-[8px] h-[1.5px]' : 'top-[4px] w-[18px] h-[2.5px]'
                  )}
                />
              </div>
            </div>
          )}

          {/* Fixed & Closed (architectural shapes stay closed, no warp) */}
          {(kind === 'fixed' || kind === 'closed') && (
            <div
              className={cn(
                'relative w-full h-full border overflow-hidden',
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
              {/* Special architectural mullions */}
              {typeId === 'upvc-bay-window' || typeId === 'upvc-bow-window' || typeId === 'upvc-oriel-window' ? (
                <div className="w-full h-full grid grid-cols-3 divide-x-2" style={{ borderColor: frameColor }}>
                  <div className="bg-sky-100/40" />
                  <div className="bg-white/30" />
                  <div className="bg-sky-100/40" />
                </div>
              ) : typeId === 'upvc-palladian-window' ? (
                <div className="w-full h-full grid grid-cols-4 divide-x-2" style={{ borderColor: frameColor }}>
                  <div className="mt-[30%] bg-sky-100/50 border-t-2" style={{ borderColor: frameColor }} />
                  <div className="col-span-2 bg-white/30" />
                  <div className="mt-[30%] bg-sky-100/50 border-t-2" style={{ borderColor: frameColor }} />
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
                      compact ? '-ml-[2px]' : '-ml-[3px]'
                    )}
                  />
                  <span
                    className={cn(
                      'absolute right-0 w-1.5 h-1.5 rounded-full bg-slate-600',
                      compact ? '-mr-[2px]' : '-mr-[3px]'
                    )}
                  />
                </div>
              ) : typeId === 'upvc-cottage-window' ? (
                <div className="w-full h-full flex flex-col">
                  <div className="h-[36%] border-b-2 grid grid-cols-2 divide-x divide-white/80" style={{ borderColor: frameColor }} />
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
                  <div className="h-[42%] border-b-2" style={{ borderColor: frameColor }} />
                  <div className="flex-1 bg-sky-100/30" />
                </div>
              ) : (
                /* Diagonal subtle pane sheen for Fixed / Round */
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-40" aria-hidden="true">
                  <line x1="15" y1="85" x2="85" y2="15" stroke="#ffffff" strokeWidth="4" />
                  <line x1="35" y1="85" x2="85" y2="35" stroke="#ffffff" strokeWidth="2" />
                </svg>
              )}
            </div>
          )}

          {/* Optional mesh texture */}
          {showMeshOverlay && !isRound && !isLunette && (
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #475569 1px, transparent 1px), linear-gradient(to bottom, #475569 1px, transparent 1px)',
                backgroundSize: compact ? '4px 4px' : '6px 6px',
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
