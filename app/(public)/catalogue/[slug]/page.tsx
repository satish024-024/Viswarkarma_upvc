import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CatalogueDetailClient from '@/components/public/CatalogueDetailClient';
import { catalogueItems, getCatalogueItemBySlug } from '@/lib/catalogue';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return catalogueItems.map((item) => ({
    slug: item.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCatalogueItemBySlug(slug);
  if (!item) {
    return { title: 'Item Not Found | Viswakarma uPVC & Aluminium' };
  }
  return {
    title: `${item.title} | Catalogue | Viswakarma uPVC & Aluminium`,
    description: `${item.title} (${item.shortPrice}). ${item.whereItSuits} Free site measurement in Rajahmundry.`,
  };
}

export default async function CatalogueDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getCatalogueItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const relatedItems = catalogueItems
    .filter((other) => other.category === item.category && other.id !== item.id)
    .slice(0, 4);

  return <CatalogueDetailClient item={item} relatedItems={relatedItems} />;
}
