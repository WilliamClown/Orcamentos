import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetService } from '../../core/budget';
import { CatalogStore } from '../../core/catalog-store';
import { BudgetEditor } from './budget-editor';

describe('BudgetEditor', () => {
  let service: BudgetService;

  beforeEach(async () => {
    const store: Record<string, string> = {};
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(
      (key: string) => store[key] ?? null,
    );
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(
      (key: string, value: string) => {
        store[key] = value;
      },
    );

    service = new BudgetService();
    const draft = service.createDraft({ title: 'Obra teste', clientName: 'João' });

    await TestBed.configureTestingModule({
      imports: [BudgetEditor],
      providers: [
        provideRouter([]),
        { provide: BudgetService, useValue: service },
        CatalogStore,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: { get: () => draft.id } },
          },
        },
      ],
    }).compileComponents();
  });

  it('loads the budget for editing', () => {
    const fixture = TestBed.createComponent(BudgetEditor);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Montar orçamento');
    expect(fixture.componentInstance['budget']()?.title).toBe('Obra teste');
  });

  it('navigates away when the budget is missing', async () => {
    TestBed.resetTestingModule();
    const navigate = vi.fn().mockResolvedValue(true);
    await TestBed.configureTestingModule({
      imports: [BudgetEditor],
      providers: [
        provideRouter([]),
        BudgetService,
        CatalogStore,
        { provide: Router, useValue: { navigate } },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: { get: () => 'missing' } },
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(BudgetEditor);
    fixture.detectChanges();
    expect(navigate).toHaveBeenCalled();
  });
});
