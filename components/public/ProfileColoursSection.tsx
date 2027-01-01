"use client";

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ProfileColourSwatch {
  id: string;
  name: string;
  hex: string;
  woodGrain?: boolean;
  lightSwatch?: boolean;
}

export const PROFILE_COLOUR_SWATCHES: ProfileColourSwatch[] = [
  { id: 'white', name: 'White', hex: '#f8fafc', lightSwatch: true },
  { id: 'brown', name: 'Brown', hex: '#7c4a2a' },
  { id: 'dark-gray', name: 'Dark Gray', hex: '#475569' },
  { id: 'teak', name: 'Teak', hex: '#b47435', woodGrain: true },
  { id: 'dark-brown', name: 'Dark Brown', hex: '#4a2c1d', woodGrain: true },
  { id: 'wengue', name: 'Wengue', hex: '#2e1f19', woodGrain: true },
  { id: 'black', name: 'Black', hex: '#1c1f24' },
  { id: 'wood-laminated', name: 'Wood Laminated', hex: '#9a6337', woodGrain: true },
  { id: 'gray', name: 'Gray', hex: '#94a3b8' },
];

export function getSwatchBackground(swatch: ProfileColourSwatch): string {
  if (!swatch.woodGrain) return swatch.hex;
  return `repeating-linear-gradient(108deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 5px), ${swatch.hex}`;
}

interface ProfileColoursSectionProps {
  selectedId?: string;
  onSelect?: (swatch: ProfileColourSwatch) => void;
  compact?: boolean;
  className?: string;
}

export default function ProfileColoursSection({
  selectedId,
  onSelect,
  compact = false,
  className,
}: ProfileColoursSectionProps) {
  const [internalSelected, setInternalSelected] = useState('white');
  const activeId = selectedId ?? internalSelected;

  const handleSelect = (swatch: ProfileColourSwatch) => {
    setInternalSelected(swatch.id);
    onSelect?.(swatch);
  };

  return (
    <section
      aria-labelledby="profile-colours-heading"
      className={cn(
        'rounded-2xl border border-brand-border bg-white',
        compact ? 'p-4' : 'p-4 sm:p-6',
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3.5">
        <h2
          id="profile-colours-heading"
          className={cn(
            'font-extrabold text-brand-primary tracking-tight',
            compact ? 'text-xs uppercase tracking-wider text-brand-bronze' : 'text-base sm:text-lg'
          )}
        >
          uPVC Profile Colours
        </h2>
        <span className="text-[11px] text-brand-muted">
          Solid &amp; wood-laminated foil finishes · Confirmed on sample swatch
        </span>
      </div>

      <div
        className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5"
        role="radiogroup"
        aria-label="uPVC profile colour swatches"
      >
        {PROFILE_COLOUR_SWATCHES.map((swatch) => {
          const isSelected = activeId === swatch.id;
          return (
            <button
              key={swatch.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelect(swatch)}
              className={cn(
                'group flex flex-col items-center gap-1.5 rounded-xl border p-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary',
                isSelected
                  ? 'border-brand-primary bg-brand-ivory ring-1 ring-brand-hero-gold/70 shadow-xs'
                  : 'border-brand-border bg-slate-50/70 hover:border-brand-secondary/70 hover:bg-white'
              )}
            >
              <span
                className={cn(
                  'relative w-9 h-9 rounded-full shadow-xs transition-transform group-hover:scale-105 flex items-center justify-center',
                  swatch.lightSwatch
                    ? 'border border-slate-300'
                    : 'border border-black/15'
                )}
                style={{ background: getSwatchBackground(swatch) }}
              >
                {isSelected && (
                  <Check
                    className={cn(
                      'w-4 h-4',
                      swatch.lightSwatch ? 'text-brand-primary' : 'text-white'
                    )}
                    strokeWidth={3}
                  />
                )}
              </span>
              <span className="text-[10.5px] sm:text-[11px] font-bold text-brand-primary text-center leading-tight">
                {swatch.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
