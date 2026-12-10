import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CatalogStore } from '../../core/catalog-store';
import { ProductList } from './product-list';

describe('ProductList', () => {
  beforeEach(async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers: [CatalogStore],
    }).compileComponents();
  });

  it('renders the products registration page', () => {
    const fixture = TestBed.createComponent(ProductList);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Produtos');
    expect(fixture.nativeElement.textContent).toContain('Salvar produto');
  });
});
