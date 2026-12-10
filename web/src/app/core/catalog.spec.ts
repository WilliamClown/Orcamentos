import { describe, expect, it } from 'vitest';
import { Catalog } from './catalog';

describe('Catalog', () => {
  const catalog = new Catalog();

  it('lists labor and product samples', () => {
    expect(catalog.list('labor').length).toBeGreaterThan(0);
    expect(catalog.list('product').length).toBeGreaterThan(0);
    expect(catalog.list().every((item) => item.unitPrice > 0)).toBe(true);
  });

  it('finds a catalog item by id', () => {
    expect(catalog.getById('labor-diaria-pedreiro')?.name).toContain('pedreiro');
    expect(catalog.getById('missing')).toBeUndefined();
  });
});
