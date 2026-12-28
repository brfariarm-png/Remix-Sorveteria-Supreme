/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DeliveryFeeRule {
  neighborhood: string;
  fee: number;
  exactCep?: string;
  cepStart?: string;
  cepEnd?: string;
}

export function resolveDeliveryFeeRule(
  deliveryFees: DeliveryFeeRule[] | undefined,
  cep: string | undefined,
  neighborhood: string | undefined
): DeliveryFeeRule | undefined {
  if (!deliveryFees || deliveryFees.length === 0) {
    return undefined;
  }

  const cleanCep = cep ? cep.replace(/\D/g, '') : '';

  // 1. First search by exact CEP
  if (cleanCep && cleanCep.length === 8) {
    const exactMatch = deliveryFees.find(df => {
      if (!df.exactCep) return false;
      return df.exactCep.replace(/\D/g, '') === cleanCep;
    });
    if (exactMatch) {
      return exactMatch;
    }

    // 2. Search by CEP ranges (ignore any rule without cepStart or cepEnd)
    // If more than one range matches, choose the smallest range (smallest interval: endNum - startNum)
    const matchingRanges = deliveryFees.filter(df => {
      const startRaw = (df.cepStart || '').replace(/\D/g, '');
      const endRaw = (df.cepEnd || '').replace(/\D/g, '');
      if (!startRaw || !endRaw || startRaw.length < 5 || endRaw.length < 5) {
        return false;
      }
      const clientNum = parseInt(cleanCep, 10);
      const startNum = parseInt(startRaw.padEnd(8, '0'), 10);
      const endNum = parseInt(endRaw.padEnd(8, '9'), 10);

      return !isNaN(clientNum) && !isNaN(startNum) && !isNaN(endNum) && clientNum >= startNum && clientNum <= endNum;
    });

    if (matchingRanges.length > 0) {
      matchingRanges.sort((a, b) => {
        const rangeA = parseInt((a.cepEnd || '').replace(/\D/g, '').padEnd(8, '9'), 10) - parseInt((a.cepStart || '').replace(/\D/g, '').padEnd(8, '0'), 10);
        const rangeB = parseInt((b.cepEnd || '').replace(/\D/g, '').padEnd(8, '9'), 10) - parseInt((b.cepStart || '').replace(/\D/g, '').padEnd(8, '0'), 10);
        return rangeA - rangeB;
      });
      return matchingRanges[0];
    }
  }

  // 3. Compare by exact neighborhood name only (no partial matching)
  if (neighborhood) {
    const cleanNeighborhood = neighborhood.trim().toLowerCase();
    const neighborhoodMatch = deliveryFees.find(df => {
      return (df.neighborhood || '').trim().toLowerCase() === cleanNeighborhood;
    });
    if (neighborhoodMatch) {
      return neighborhoodMatch;
    }
  }

  return undefined;
}
