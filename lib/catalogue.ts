import { categoryGuides, type CategoryGuideItem } from '@/lib/data/business';

export type CatalogueCategory =
  | 'All'
  | 'uPVC Windows'
  | 'uPVC Doors'
  | 'Aluminium'
  | 'Mesh'
  | 'Glass';

export const CATALOGUE_CATEGORIES: CatalogueCategory[] = [
  'All',
  'uPVC Windows',
  'uPVC Doors',
  'Aluminium',
  'Mesh',
  'Glass',
];

export type CatalogueItem = CategoryGuideItem & {
  category: Exclude<CatalogueCategory, 'All'>;
  sortPriceMin: number | null;
  sortPriceMax: number | null;
  isPerUnit: boolean;
  isQuoteOnly: boolean;
  shortPrice: string;
};

export function getCatalogueCategory(
  item: CategoryGuideItem
): Exclude<CatalogueCategory, 'All'> {
  if (item.group === 'uPVC') {
    if (item.id.includes('door') || item.id.includes('main-entrance')) return 'uPVC Doors';
    return 'uPVC Windows';
  }
  return item.group;
}

export function getItemPricingMeta(item: CategoryGuideItem): {
  sortPriceMin: number | null;
  sortPriceMax: number | null;
  isPerUnit: boolean;
  isQuoteOnly: boolean;
  shortPrice: string;
} {
  const raw = item.priceGuide;
  const isQuoteOnly = !raw.includes('₹');
  const isPerUnit = raw.toLowerCase().includes('/ unit');

  if (isQuoteOnly) {
    return {
      sortPriceMin: null,
      sortPriceMax: null,
      isPerUnit: false,
      isQuoteOnly: true,
      shortPrice: 'Quote on survey',
    };
  }

  const numbers = Array.from(raw.matchAll(/₹([\d,]+)/g)).map((m) =>
    Number(m[1].replace(/,/g, ''))
  );
  const sortPriceMin = numbers.length > 0 ? Math.min(...numbers) : null;
  const sortPriceMax = numbers.length > 0 ? Math.max(...numbers) : null;

  // Compact price line for cards
  let shortPrice = raw;
  if (item.id === 'aluminium-balcony-door') {
    shortPrice = 'Est. ₹650–₹950 / sq.ft*';
  } else if (item.id === 'pleated-sliding-mesh') {
    shortPrice = 'Est. ₹40–₹250 / sq.ft*';
  }

  return {
    sortPriceMin,
    sortPriceMax,
    isPerUnit,
    isQuoteOnly: false,
    shortPrice,
  };
}

export const catalogueItems: CatalogueItem[] = categoryGuides.map((item) => ({
  ...item,
  category: getCatalogueCategory(item),
  ...getItemPricingMeta(item),
}));

export function getCatalogueItemBySlug(slug: string): CatalogueItem | undefined {
  return catalogueItems.find((item) => item.id === slug);
}

export function buildProductWhatsAppMessage(
  item: { title: string; shortPrice?: string; priceGuide?: string },
  opts?: { width?: string; height?: string; unit?: string; qty?: string }
): string {
  const lines = [
    `Hello Viswakarma uPVC & Aluminium,`,
    `I am interested in: ${item.title}`,
  ];
  const price = item.shortPrice || item.priceGuide;
  if (price) {
    lines.push(`Price guide shown: ${price}`);
  }
  const hasSize =
    (opts?.width && opts.width.trim() !== '') ||
    (opts?.height && opts.height.trim() !== '');
  if (hasSize) {
    const unit = opts?.unit || 'ft';
    lines.push(
      `Approx. size: ${opts?.width?.trim() || '?'} x ${opts?.height?.trim() || '?'} ${unit}`
    );
  }
  if (opts?.qty && opts.qty.trim() !== '') {
    lines.push(`Quantity: ${opts.qty.trim()}`);
  }
  lines.push(`Please share details & free site measurement availability in Rajahmundry.`);
  return lines.join('\n');
}
