import { ConfiguratorState, PriceBreakdown } from '../types';
import { productTypes, productSeries, colorOptions, glassOptions, meshOptions, hardwareOptions } from '../config/data';
import { businessSettings } from '@/lib/data/business';
import { formatINR } from '@/lib/utils';

export function generateWhatsAppLink(state: ConfiguratorState, price: PriceBreakdown): string {
  // Find name strings
  const typeObj = productTypes.find(t => t.id === state.typeId);
  const seriesObj = productSeries.find(s => s.id === state.seriesId);
  const colorObj = colorOptions.find(c => c.id === state.colorId);
  const glassObj = glassOptions.find(g => g.id === state.glassId);
  const meshObj = meshOptions.find(m => m.id === state.meshId);
  const hardwareObj = hardwareOptions.find(h => h.id === state.hardwareId);

  const familyName = state.family === 'upvc' ? 'uPVC' : 'Aluminium';
  const categoryLabels: Record<string, string> = {
    windows: 'Windows',
    doors: 'Doors',
    mesh: 'Mosquito Mesh',
    glass: 'Glass Work',
  };
  const categoryName = categoryLabels[typeObj?.category || state.category] || state.category;
  const typeName = typeObj?.name || state.typeId;
  const seriesName = seriesObj?.name || state.seriesId;
  const colorName = colorObj?.name || state.colorId;
  const glassName = glassObj?.name || state.glassId;
  const meshName = meshObj?.name || state.meshId;
  const hardwareName = hardwareObj?.name || state.hardwareId;

  const sizeLine = price.pricingMode === 'per_unit'
    ? `- Quantity: ${Math.max(1, Math.round(price.areaSqFt))} unit(s)`
    : `- Total Area: ${price.areaSqFt % 1 === 0 ? price.areaSqFt.toFixed(0) : price.areaSqFt.toFixed(1)} sq.ft`;

  const rangeLine = price.pricingMode === 'quote_only'
    ? `- Range: Quote on site survey (depends on height, scaffolding & glass spec)`
    : `- Range: ${formatINR(price.estimatedMinTotal)} to ${formatINR(price.estimatedMaxTotal)}`;

  const callbackLabels: Record<string, string> = {
    morning: 'Morning (9:30 AM - 12:00 PM)',
    afternoon: 'Afternoon (12:00 PM - 4:00 PM)',
    evening: 'Evening (4:00 PM - 7:00 PM)',
  };
  const callbackLabel = callbackLabels[state.preferredCallbackTime] || state.preferredCallbackTime;

  const messageText = `Hello Viswakarma uPVC & Aluminium! I would like a quote for a custom window/door:

*System Configuration:*
- Material: ${familyName}
- Type: ${categoryName}
- Design: ${typeName}
- Series: ${seriesName}
${sizeLine}
- Color Option: ${colorName}
- Glass Option: ${glassName}
- Mesh Option: ${meshName}
- Hardware Option: ${hardwareName}
- Installation Needed: ${state.installationRequired ? 'Yes' : 'No'}

*Estimated Price Guide:*
${rangeLine}
- Note: Estimate only. Final written quotation after free site measurement in Rajahmundry.

*Client Details:*
- Client Name: ${state.customerName}
- Location: ${state.customerCity}
- Preferred Callback: ${callbackLabel}
- Contact Phone: ${state.customerPhone}

Looking forward to hearing from you. Thanks!`;

  // Encode the message
  const encodedText = encodeURIComponent(messageText);
  
  // Strip non-digit characters from the business WhatsApp number
  const cleanPhone = businessSettings.whatsapp.replace(/\D/g, '');

  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}
