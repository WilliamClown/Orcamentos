import { BudgetLine, BudgetTotals } from './models';

/** Line total: quantity × unit price, never negative. */
export function lineTotal(line: Pick<BudgetLine, 'quantity' | 'unitPrice'>): number {
  const quantity = Number.isFinite(line.quantity) ? Math.max(0, line.quantity) : 0;
  const unitPrice = Number.isFinite(line.unitPrice) ? Math.max(0, line.unitPrice) : 0;
  return roundMoney(quantity * unitPrice);
}

/** Aggregate labor, product and grand totals for a budget. */
export function calculateTotals(lines: readonly BudgetLine[]): BudgetTotals {
  let labor = 0;
  let products = 0;

  for (const line of lines) {
    const total = lineTotal(line);
    if (line.kind === 'labor') {
      labor += total;
    } else {
      products += total;
    }
  }

  return {
    labor: roundMoney(labor),
    products: roundMoney(products),
    grand: roundMoney(labor + products),
  };
}

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function createId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID()}`;
}
