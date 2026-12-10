import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetService } from './budget';
import { Catalog } from './catalog';

describe('BudgetService', () => {
  let service: BudgetService;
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
  });

  it('creates, saves and lists budgets', () => {
    const draft = service.createDraft({
      title: 'Reforma banheiro',
      clientName: 'Maria',
    });

    expect(draft.id).toContain('orc_');
    expect(service.list()).toHaveLength(1);

    const catalog = new Catalog();
    const labor = catalog.getById('labor-diaria-pedreiro')!;
    draft.lines = [service.lineFromCatalog(labor, 3)];
    service.save(draft);

    const saved = service.getById(draft.id)!;
    expect(saved.clientName).toBe('Maria');
    expect(service.totals(saved)).toEqual({
      labor: 840,
      products: 0,
      grand: 840,
    });
  });

  it('removes a budget', () => {
    const draft = service.createDraft({ title: 'Temp' });
    service.remove(draft.id);
    expect(service.getById(draft.id)).toBeUndefined();
  });
});
