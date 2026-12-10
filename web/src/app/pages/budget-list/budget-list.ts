import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BudgetService } from '../../core/budget';
import { BUDGET_STATUS_LABEL, isBudgetMutable } from '../../core/budget-status';
import { BrlCurrencyPipe } from '../../shared/brl-currency-pipe';

@Component({
  selector: 'app-budget-list',
  imports: [RouterLink, DatePipe, BrlCurrencyPipe],
  templateUrl: './budget-list.html',
  styleUrl: './budget-list.css',
})
export class BudgetList {
  private readonly budgetsApi = inject(BudgetService);
  private readonly router = inject(Router);

  protected readonly statusLabel = BUDGET_STATUS_LABEL;

  protected readonly budgets = computed(() =>
    this.budgetsApi.budgets().map((budget) => ({
      ...budget,
      totals: this.budgetsApi.totals(budget),
      mutable: isBudgetMutable(budget.status),
    })),
  );

  protected create(): void {
    const id = this.budgetsApi.createDraft({
      title: 'Orçamento de obra',
      notes: 'Validade sugerida: 15 dias.',
    }).id;
    void this.router.navigate(['/orcamentos', id, 'editar']);
  }

  protected remove(id: string, title: string): void {
    if (!confirm(`Excluir o orçamento "${title}"?`)) {
      return;
    }
    try {
      this.budgetsApi.remove(id);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Não foi possível excluir.');
    }
  }
}
