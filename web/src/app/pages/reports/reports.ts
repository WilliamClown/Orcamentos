import { Component, computed, inject } from '@angular/core';
import { BudgetService } from '../../core/budget';
import { CatalogStore } from '../../core/catalog-store';
import { BrlCurrencyPipe } from '../../shared/brl-currency-pipe';

@Component({
  selector: 'app-reports',
  imports: [BrlCurrencyPipe],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports {
  private readonly budgetsApi = inject(BudgetService);
  private readonly catalog = inject(CatalogStore);

  protected readonly summary = computed(() =>
    this.budgetsApi.reportSummary(
      this.catalog.list('product').length,
      this.catalog.list('labor').length,
    ),
  );
}
