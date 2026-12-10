import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CatalogStore } from './catalog-store';

describe('CatalogStore', () => {
  let store: CatalogStore;
  let memory: Record<string, string>;

  beforeEach(() => {
    memory = {};
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(
      (key: string) => memory[key] ?? null,
    );
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(
      (key: string, value: string) => {
        memory[key] = value;
      },
    );
    store = new CatalogStore();
  });

  it('seeds products and services separately', () => {
    expect(store.list('product').length).toBeGreaterThan(0);
    expect(store.list('labor').length).toBeGreaterThan(0);
  });

  it('creates and updates a product', () => {
    const created = store.create({
      kind: 'product',
      name: 'Brita 1',
      description: 'Metro cúbico',
      unit: 'm3',
      unitPrice: 95,
      active: true,
    });
    expect(created.id).toContain('prd_');
    store.update({ ...created, unitPrice: 99 });
    expect(store.getById(created.id)?.unitPrice).toBe(99);
  });

  it('removes a service', () => {
    const created = store.create({
      kind: 'labor',
      name: 'Pintura',
      description: '',
      unit: 'm2',
      unitPrice: 22,
      active: true,
    });
    store.remove(created.id);
    expect(store.getById(created.id)).toBeUndefined();
  });
});
