import React from 'react';
import Configurator from '@/features/configurator/components/Configurator';

export const metadata = {
  title: 'uPVC Window & Door Price Estimator, Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Configure sizes and estimate uPVC windows and doors in Rajahmundry. Send your configuration directly to WhatsApp.',
};

export default function UpvcConfiguratorPage() {
  return (
    <div className="py-8 sm:py-12 bg-slate-50/30 flex-grow">
      <Configurator initialFamily="upvc" />
    </div>
  );
}
