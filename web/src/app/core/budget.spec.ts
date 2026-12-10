import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetService } from './budget';
import { CatalogStore } from './catalog-store';

describe('BudgetService', () => {
  let service: BudgetService;
  let catalog: CatalogStore;
  let store: Record<string, string>;

  beforeEach(() => {
    store = {};
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(
      (key: string) => store[key] ?? null,
    );
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(
      (key: string, value: string) => {
        store[key] = value;
      },
    );
    service = new BudgetService();
    catalog = new CatalogStore();
  });

  it('creates, saves and lists budgets', () => {
    const draft = service.createDraft({
      title: 'Reforma banheiro',
      clientName: 'Maria',
    });
    expect(draft.status).toBe('draft');

    const labor = catalog.getById('labor-diaria-pedreiro')!;
    draft.lines = [service.lineFromCatalog(labor, 3)];
    const saved = service.save(draft);

    expect(saved.status).toBe('saved');
    expect(service.totals(saved)).toEqual({
      labor: 840,
      products: 0,
      grand: 840,
    });
  });

  it('sends, accepts and converts without allowing further edits', () => {
    const draft = service.createDraft({ title: 'Muro' });
    service.save(draft);
    service.markSent(draft.id);
    service.markAccepted(draft.id);
    const order = service.convertTo(draft.id, 'order');

    expect(order.status).toBe('order');
    expect(() => service.save(order)).toThrow();
    expect(() => service.remove(order.id)).toThrow();
  });

  it('builds report summary counts', () => {
    const draft = service.createDraft({ title: 'A' });
    service.save(draft);
    service.markSent(draft.id);

    const summary = service.reportSummary(5, 4);
    expect(summary.budgetCount).toBe(1);
    expect(summary.sentCount).toBe(1);
    expect(summary.productCount).toBe(5);
    expect(summary.serviceCount).toBe(4);
  });
});
