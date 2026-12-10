import { describe, expect, it } from 'vitest';
import { calculateTotals, lineTotal, roundMoney } from './budget-math';
import { BudgetLine } from './models';

describe('budget-math', () => {
  describe('lineTotal', () => {
    it('multiplies quantity by unit price', () => {
      expect(lineTotal({ quantity: 8, unitPrice: 45 })).toBe(360);
    });

    it('treats negative values as zero', () => {
      expect(lineTotal({ quantity: -2, unitPrice: 10 })).toBe(0);
      expect(lineTotal({ quantity: 2, unitPrice: -10 })).toBe(0);
    });

    it('treats non-finite values as zero', () => {
      expect(lineTotal({ quantity: Number.NaN, unitPrice: 10 })).toBe(0);
      expect(lineTotal({ quantity: 2, unitPrice: Number.POSITIVE_INFINITY })).toBe(0);
    });
  });

  describe('calculateTotals', () => {
    const lines: BudgetLine[] = [
      {
        id: '1',
        kind: 'labor',
        description: 'Assentamento de piso',
        unit: 'm2',
        quantity: 20,
        unitPrice: 45,
      },
      {
        id: '2',
        kind: 'product',
        description: 'Argamassa AC-II',
        unit: 'saco',
        quantity: 10,
        unitPrice: 28.9,
      },
      {
        id: '3',
        kind: 'labor',
        description: 'Rejunte',
        unit: 'm2',
        quantity: 20,
        unitPrice: 12,
      },
    ];

    it('splits labor and products and sums the grand total', () => {
      expect(calculateTotals(lines)).toEqual({
        labor: 1140,
        products: 289,
        grand: 1429,
      });
    });

    it('returns zeros for an empty budget', () => {
      expect(calculateTotals([])).toEqual({ labor: 0, products: 0, grand: 0 });
    });
  });

  describe('roundMoney', () => {
    it('rounds to two decimal places', () => {
      expect(roundMoney(10.006)).toBe(10.01);
      expect(roundMoney(10.004)).toBe(10);
    });
  });
});
