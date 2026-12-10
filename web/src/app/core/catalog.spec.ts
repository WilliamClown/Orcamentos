import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { Catalog } from './catalog';
import { CatalogStore } from './catalog-store';

describe('Catalog', () => {
  beforeEach(() => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => undefined);
    TestBed.configureTestingModule({
      providers: [Catalog, CatalogStore],
    });
  });

  it('lists active labor and product items from the store', () => {
    const catalog = TestBed.inject(Catalog);
    expect(catalog.list('labor').length).toBeGreaterThan(0);
    expect(catalog.list('product').length).toBeGreaterThan(0);
    expect(catalog.getById('labor-diaria-pedreiro')?.name).toContain('pedreiro');
  });
});
