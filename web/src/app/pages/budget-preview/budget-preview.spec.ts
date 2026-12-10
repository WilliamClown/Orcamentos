import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetService } from '../../core/budget';
import { BudgetPreview } from './budget-preview';

describe('BudgetPreview', () => {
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

    const service = new BudgetService();
    const draft = service.createDraft({ title: 'Muro', clientName: 'Ana' });
    draft.lines = [
      service.lineFromCatalog(
        {
          id: 'x',
          kind: 'labor',
          name: 'Diária de pedreiro',
          description: '',
          unit: 'dia',
          unitPrice: 280,
          active: true,
        },
        2,
      ),
    ];
    service.save(draft);

    await TestBed.configureTestingModule({
      imports: [BudgetPreview],
      providers: [
        provideRouter([]),
        { provide: BudgetService, useValue: service },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: { get: () => draft.id } },
          },
        },
      ],
    }).compileComponents();
  });

  it('renders actions for a mutable saved budget', () => {
    const fixture = TestBed.createComponent(BudgetPreview);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Muro');
    expect(fixture.nativeElement.textContent).toContain('Enviar');
    expect(fixture.nativeElement.textContent).toContain('Imprimir');
    expect(fixture.nativeElement.textContent).toMatch(/R\$\s?560,00/);
  });
});
