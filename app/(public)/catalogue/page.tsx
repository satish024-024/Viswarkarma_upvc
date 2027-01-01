import type { Metadata } from 'next';
import CatalogueClient from '@/components/public/CatalogueClient';

export const metadata: Metadata = {
  title: 'Product Catalogue | Viswakarma uPVC & Aluminium Rajahmundry',
  description:
    'Browse uPVC windows, uPVC doors, aluminium systems, mosquito mesh, and glass railings with estimate price guides. Order on WhatsApp or call for free site measurement in Rajahmundry.',
};

export default function CataloguePage() {
  return <CatalogueClient />;
}
