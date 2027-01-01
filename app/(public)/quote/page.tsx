import React from 'react';
import Configurator from '@/features/configurator/components/Configurator';

export const metadata = {
  title: 'Window & Door Price Estimator, Rajahmundry | Viswakarma uPVC & Aluminium',
  description: 'Configure uPVC or aluminium windows and doors, see an estimated price guide, and send details directly to WhatsApp for a free site measurement in Rajahmundry.',
};

export default function QuotePage() {
  return (
    <div className="py-8 sm:py-12 bg-slate-50/30 flex-grow">
      <Configurator />
    </div>
  );
}
