import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BudgetService } from '../../core/budget';
import { lineTotal } from '../../core/budget-math';
import { Catalog } from '../../core/catalog';
import { Budget, BudgetLine, CatalogItem, LineKind, Unit } from '../../core/models';
import { BrlCurrencyPipe } from '../../shared/brl-currency-pipe';

@Component({
  selector: 'app-budget-editor',
  imports: [FormsModule, RouterLink, BrlCurrencyPipe],
  templateUrl: './budget-editor.html',
  styleUrl: './budget-editor.css',
})
export class BudgetEditor implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly budgetsApi = inject(BudgetService);
  private readonly catalogApi = inject(Catalog);

  protected readonly units: Unit[] = [
    'hora',
    'dia',
    'm2',
    'm3',
    'unidade',
    'kg',
    'saco',
    'lata',
  ];

  protected readonly budget = signal<Budget | null>(null);
  protected readonly savedFlash = signal(false);
  protected readonly laborCatalog = this.catalogApi.list('labor');
  protected readonly productCatalog = this.catalogApi.list('product');

  protected readonly totals = computed(() => {
    const current = this.budget();
    return current
      ? this.budgetsApi.totals(current)
      : { labor: 0, products: 0, grand: 0 };
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      void this.router.navigate(['/']);
      return;
    }
    const existing = this.budgetsApi.getById(id);
    if (!existing) {
      void this.router.navigate(['/']);
      return;
    }
    this.budget.set(structuredClone(existing));
  }

  protected patch(field: keyof Budget, value: string): void {
    this.budget.update((current) => (current ? { ...current, [field]: value } : current));
  }

  protected addFromCatalog(item: CatalogItem): void {
    this.budget.update((current) => {
      if (!current) {
        return current;
      }
      return {
        ...current,
        lines: [...current.lines, this.budgetsApi.lineFromCatalog(item)],
      };
    });
  }

  protected addBlank(kind: LineKind): void {
    this.budget.update((current) => {
      if (!current) {
        return current;
      }
      return {
        ...current,
        lines: [...current.lines, this.budgetsApi.emptyLine(kind)],
      };
    });
  }

  protected updateLine(lineId: string, patch: Partial<BudgetLine>): void {
    this.budget.update((current) => {
      if (!current) {
        return current;
      }
      return {
        ...current,
        lines: current.lines.map((line) =>
          line.id === lineId ? { ...line, ...patch } : line,
        ),
      };
    });
  }

  protected removeLine(lineId: string): void {
    this.budget.update((current) => {
      if (!current) {
        return current;
      }
      return {
        ...current,
        lines: current.lines.filter((line) => line.id !== lineId),
      };
    });
  }

  protected lineAmount(line: BudgetLine): number {
    return lineTotal(line);
  }

  protected save(): void {
    const current = this.budget();
    if (!current) {
      return;
    }
    const saved = this.budgetsApi.save(current);
    this.budget.set(structuredClone(saved));
    this.savedFlash.set(true);
    window.setTimeout(() => this.savedFlash.set(false), 1800);
  }

  protected saveAndPreview(): void {
    this.save();
    const current = this.budget();
    if (current) {
      void this.router.navigate(['/orcamentos', current.id]);
    }
  }
}
