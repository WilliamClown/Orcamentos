import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetService } from '../../core/budget';
import { CatalogStore } from '../../core/catalog-store';
import { Reports } from './reports';

describe('Reports', () => {
  beforeEach(async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [Reports],
      providers: [BudgetService, CatalogStore],
    }).compileComponents();
  });

  it('shows report headings', () => {
    const fixture = TestBed.createComponent(Reports);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Relatórios');
    expect(fixture.nativeElement.textContent).toContain('Valores convertidos');
  });
});
