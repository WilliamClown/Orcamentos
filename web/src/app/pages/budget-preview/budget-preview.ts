import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BudgetService } from '../../core/budget';
import { lineTotal } from '../../core/budget-math';
import { Budget, BudgetLine } from '../../core/models';
import { BrlCurrencyPipe } from '../../shared/brl-currency-pipe';

@Component({
  selector: 'app-budget-preview',
  imports: [RouterLink, DatePipe, BrlCurrencyPipe],
  templateUrl: './budget-preview.html',
  styleUrl: './budget-preview.css',
})
export class BudgetPreview implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly budgetsApi = inject(BudgetService);

  protected readonly budget = signal<Budget | null>(null);
  protected readonly totals = computed(() => {
    const current = this.budget();
    return current
      ? this.budgetsApi.totals(current)
      : { labor: 0, products: 0, grand: 0 };
  });

  protected readonly laborLines = computed(
    () => this.budget()?.lines.filter((line) => line.kind === 'labor') ?? [],
  );
  protected readonly productLines = computed(
    () => this.budget()?.lines.filter((line) => line.kind === 'product') ?? [],
  );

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
    this.budget.set(existing);
  }

  protected amount(line: BudgetLine): number {
    return lineTotal(line);
  }

  protected print(): void {
    window.print();
  }
}
