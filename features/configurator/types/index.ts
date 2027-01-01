export type ProductFamily = 'upvc' | 'aluminium';
export type ProductCategory = 'windows' | 'doors' | 'mesh' | 'glass';
export type PricingMode = 'per_sqft' | 'per_unit' | 'quote_only';

export interface ProductType {
  id: string;
  name: string;
  family: ProductFamily;
  category: ProductCategory;
  universalFamily?: boolean; // true for Mesh & Glass items available under either material
  description: string;
  basePricePerSqFt: number; // base rate in INR (per sq.ft, or per unit when pricingMode === 'per_unit')
  priceRangeLabel: string; // e.g. "Est. ₹450–₹600 / sq.ft*"
  pricingMode?: PricingMode;
  image?: string;
  imageFit?: 'cover' | 'contain';
  supportedSeries: string[]; // series IDs that support this type
}

export interface ProductSeries {
  id: string;
  name: string;
  family: ProductFamily;
  description: string;
  thickness: string; // e.g. "60mm", "88mm", "112mm"
  priceModifierPerSqFt: number; // added to base price
}

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  priceMultiplier: number; // e.g. 1.0 for White, 1.25 for wood finish
  description: string;
  isWoodGrain?: boolean;
}

export interface GlassOption {
  id: string;
  name: string;
  description: string;
  priceModifierPerSqFt: number; // added to base price
}

export interface MeshOption {
  id: string;
  name: string;
  description: string;
  priceModifierPerSqFt: number; // added to base price
}

export interface HardwareOption {
  id: string;
  name: string;
  description: string;
  priceModifierPerUnit: number; // added flat per unit
}

export interface ConfiguratorState {
  family: ProductFamily;
  category: ProductCategory;
  typeId: string;
  seriesId: string;
  totalAreaSqFt: number; // combined area across all windows/doors (or unit count for per-unit doors)
  colorId: string;
  glassId: string;
  meshId: string;
  hardwareId: string;

  // Handoff details
  installationRequired: boolean;
  customerName: string;
  customerPhone: string;
  customerCity: string;
  preferredCallbackTime: string;
}

export interface PriceBreakdown {
  pricingMode: PricingMode;
  areaSqFt: number;
  basePricePerSqFt: number;
  seriesModifierPerSqFt: number;
  glassModifierPerSqFt: number;
  meshModifierPerSqFt: number;
  colorMultiplier: number;
  hardwareModifierPerUnit: number;

  // Totals
  unitPrice: number;
  subtotal: number;
  installationPrice: number;
  estimatedMinTotal: number;
  estimatedMaxTotal: number;
}
