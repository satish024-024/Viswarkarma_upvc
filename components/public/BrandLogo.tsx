"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  variant?: 'navy' | 'ivory';
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Official Viswakarma emblem (unfiltered original gold deity artwork) paired with
 * crisp serif wordmark and uppercase subtitle.
 */
export default function BrandLogo({
  variant = 'navy',
  size = 'md',
  className,
}: BrandLogoProps) {
  const isIvory = variant === 'ivory';
  const imgClass = size === 'sm' ? 'h-9 w-auto' : 'h-10 lg:h-11 w-auto';
  const titleClass = size === 'sm' ? 'text-[19px] leading-none' : 'text-[21px] leading-none';
  const subClass =
    size === 'sm'
      ? 'text-[8.5px] tracking-[0.11em] mt-0.5'
      : 'text-[9.5px] tracking-[0.12em] mt-0.5';

  return (
    <span className={cn('inline-flex items-center gap-2.5 shrink-0', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-god.png"
        alt=""
        aria-hidden="true"
        className={cn(imgClass, 'object-contain select-none')}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif font-bold tracking-[-0.015em] transition-colors duration-200',
            titleClass,
            isIvory ? 'text-brand-ivory' : 'text-brand-primary'
          )}
        >
          Viswakarma
        </span>
        <span
          className={cn(
            'font-sans font-bold uppercase transition-colors duration-200',
            subClass,
            isIvory ? 'text-brand-hero-gold' : 'text-brand-bronze'
          )}
        >
          uPVC &amp; Aluminium
        </span>
      </span>
    </span>
  );
}
