import { ConfiguratorState, PriceBreakdown } from '../types';
import { productTypes, productSeries, colorOptions, glassOptions, meshOptions, hardwareOptions } from '../config/data';

export function calculatePrice(state: ConfiguratorState): PriceBreakdown {
  const {
    typeId,
    seriesId,
    totalAreaSqFt,
    colorId,
    glassId,
    meshId,
    hardwareId,
    installationRequired
  } = state;

  const areaSqFt = Number.isFinite(totalAreaSqFt) ? Math.max(0, totalAreaSqFt) : 0;

  // Find options
  const typeObj = productTypes.find(t => t.id === typeId) || productTypes[0];
  const seriesObj = productSeries.find(s => s.id === seriesId && typeObj.supportedSeries.includes(s.id))
    || productSeries.find(s => typeObj.supportedSeries.includes(s.id))
    || productSeries[0];
  const colorObj = colorOptions.find(c => c.id === colorId) || colorOptions[0];
  const glassObj = glassOptions.find(g => g.id === glassId) || glassOptions[0];
  const meshObj = meshOptions.find(m => m.id === meshId) || meshOptions[0];
  const hardwareObj = hardwareOptions.find(h => h.id === hardwareId) || hardwareOptions[0];

  const pricingMode = typeObj.pricingMode || 'per_sqft';
  const basePricePerSqFt = typeObj.basePricePerSqFt;
  const seriesModifierPerSqFt = pricingMode === 'per_sqft' ? seriesObj.priceModifierPerSqFt : 0;
  const glassModifierPerSqFt = pricingMode === 'per_sqft' ? glassObj.priceModifierPerSqFt : 0;
  const meshModifierPerSqFt = pricingMode === 'per_sqft' ? meshObj.priceModifierPerSqFt : 0;
  const colorMultiplier = colorObj.priceMultiplier;
  const hardwareModifierPerUnit = hardwareObj.priceModifierPerUnit;

  if (pricingMode === 'quote_only') {
    return {
      pricingMode,
      areaSqFt,
      basePricePerSqFt: 0,
      seriesModifierPerSqFt: 0,
      glassModifierPerSqFt: 0,
      meshModifierPerSqFt: 0,
      colorMultiplier,
      hardwareModifierPerUnit: 0,
      unitPrice: 0,
      subtotal: 0,
      installationPrice: 0,
      estimatedMinTotal: 0,
      estimatedMaxTotal: 0
    };
  }

  // Real-world window calculation formula:
  // Frame profiles cost is affected by color multiplier (wood finish foils are expensive).
  // Glass and mesh are independent of frame color.
  // Hardware is a flat charge when area/quantity > 0.
  const hardwareCharge = areaSqFt > 0 ? hardwareModifierPerUnit : 0;
  const subtotal = pricingMode === 'per_unit'
    ? Math.round((basePricePerSqFt * colorMultiplier + hardwareCharge) * areaSqFt)
    : Math.round(
        ((basePricePerSqFt + seriesModifierPerSqFt) * colorMultiplier +
          glassModifierPerSqFt +
          meshModifierPerSqFt) *
          areaSqFt +
          hardwareCharge
      );
  const unitPrice = subtotal;

  // Installation charges (realistic: ₹60/sq.ft min ₹1,500; or ₹1,200/door unit min ₹1,500)
  const installationPrice = installationRequired && areaSqFt > 0
    ? Math.round(
        Math.max(1500, pricingMode === 'per_unit' ? areaSqFt * 1200 : areaSqFt * 60)
      )
    : 0;

  // 15% range for uncertainty in site alignment, locks, weather-stripping or custom scaffolding
  const estimatedMinTotal = subtotal + installationPrice;
  const estimatedMaxTotal = Math.round(estimatedMinTotal * 1.15);

  return {
    pricingMode,
    areaSqFt,
    basePricePerSqFt,
    seriesModifierPerSqFt,
    glassModifierPerSqFt,
    meshModifierPerSqFt,
    colorMultiplier,
    hardwareModifierPerUnit,
    unitPrice,
    subtotal,
    installationPrice,
    estimatedMinTotal,
    estimatedMaxTotal
  };
}
