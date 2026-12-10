import { describe, expect, it } from 'vitest';
import {
  canAcceptBudget,
  canConvertBudget,
  canSendBudget,
  isBudgetMutable,
  isConvertedBudget,
} from './budget-status';

describe('budget-status', () => {
  it('allows edit/delete until conversion', () => {
    expect(isBudgetMutable('draft')).toBe(true);
    expect(isBudgetMutable('saved')).toBe(true);
    expect(isBudgetMutable('sent')).toBe(true);
    expect(isBudgetMutable('accepted')).toBe(true);
    expect(isBudgetMutable('order')).toBe(false);
    expect(isBudgetMutable('purchase_order')).toBe(false);
  });

  it('gates send, accept and convert transitions', () => {
    expect(canSendBudget('saved')).toBe(true);
    expect(canSendBudget('order')).toBe(false);
    expect(canAcceptBudget('sent')).toBe(true);
    expect(canAcceptBudget('draft')).toBe(false);
    expect(canConvertBudget('accepted')).toBe(true);
    expect(canConvertBudget('sent')).toBe(false);
    expect(isConvertedBudget('purchase_order')).toBe(true);
  });
});
