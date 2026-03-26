/**
 * Tax calculation helpers for Germany / EU OSS.
 * IMPORTANT: Verify all rates and OSS thresholds with a German Steuerberater
 * before processing real transactions.
 *
 * Germany standard VAT: 19%  (most goods and services)
 * Germany reduced VAT:   7%  (food, books, certain other items)
 * Reference: § 12 UStG
 */

export interface TaxLine {
  rate: number;      // e.g. 0.19
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
}

export interface VatBreakdown {
  lines: TaxLine[];
  totalNet: number;
  totalVat: number;
  totalGross: number;
}

/** Strip VAT from a gross price */
export function netFromGross(gross: number, rate: number): number {
  return gross / (1 + rate);
}

/** Calculate VAT amount from gross price */
export function vatFromGross(gross: number, rate: number): number {
  return gross - netFromGross(gross, rate);
}

export interface CartLineForTax {
  priceGross: number;
  quantity: number;
  vatRate: number; // e.g. 0.19 or 0.07
}

/** Build a full VAT breakdown across multiple cart lines */
export function buildVatBreakdown(
  lines: CartLineForTax[],
  shippingGross = 0,
  shippingVatRate = 0.19
): VatBreakdown {
  const rateMap: Record<number, TaxLine> = {};

  for (const line of lines) {
    const gross = line.priceGross * line.quantity;
    const net = netFromGross(gross, line.vatRate);
    const vat = gross - net;

    if (!rateMap[line.vatRate]) {
      rateMap[line.vatRate] = { rate: line.vatRate, netAmount: 0, vatAmount: 0, grossAmount: 0 };
    }
    rateMap[line.vatRate].netAmount += net;
    rateMap[line.vatRate].vatAmount += vat;
    rateMap[line.vatRate].grossAmount += gross;
  }

  // Add shipping VAT
  if (shippingGross > 0) {
    const shippingNet = netFromGross(shippingGross, shippingVatRate);
    const shippingVat = shippingGross - shippingNet;
    if (!rateMap[shippingVatRate]) {
      rateMap[shippingVatRate] = { rate: shippingVatRate, netAmount: 0, vatAmount: 0, grossAmount: 0 };
    }
    rateMap[shippingVatRate].netAmount += shippingNet;
    rateMap[shippingVatRate].vatAmount += shippingVat;
    rateMap[shippingVatRate].grossAmount += shippingGross;
  }

  const taxLines = Object.values(rateMap).sort((a, b) => b.rate - a.rate);

  return {
    lines: taxLines,
    totalNet: taxLines.reduce((s, l) => s + l.netAmount, 0),
    totalVat: taxLines.reduce((s, l) => s + l.vatAmount, 0),
    totalGross: taxLines.reduce((s, l) => s + l.grossAmount, 0),
  };
}

/** Round to 2 decimal places (half-up) */
export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Convert euros to Stripe cents */
export function eurosToCents(euros: number): number {
  return Math.round(euros * 100);
}
