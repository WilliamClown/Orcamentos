import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BudgetService } from '../../core/budget';
import { lineTotal } from '../../core/budget-math';
import {
  BUDGET_STATUS_LABEL,
  canAcceptBudget,
  canConvertBudget,
  canSendBudget,
  isBudgetMutable,
} from '../../core/budget-status';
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

  protected readonly statusLabel = BUDGET_STATUS_LABEL;
  protected readonly budget = signal<Budget | null>(null);
  protected readonly message = signal('');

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
  protected readonly mutable = computed(() => {
    const current = this.budget();
    return current ? isBudgetMutable(current.status) : false;
  });
  protected readonly canSend = computed(() => {
    const current = this.budget();
    return current ? canSendBudget(current.status) && isBudgetMutable(current.status) : false;
  });
  protected readonly canAccept = computed(() => {
    const current = this.budget();
    return current ? canAcceptBudget(current.status) && isBudgetMutable(current.status) : false;
  });
  protected readonly canConvert = computed(() => {
    const current = this.budget();
    return current ? canConvertBudget(current.status) : false;
  });

  ngOnInit(): void {
    this.reload();
  }

  protected amount(line: BudgetLine): number {
    return lineTotal(line);
  }

  protected print(): void {
    window.print();
  }

  protected send(): void {
    const current = this.budget();
    if (!current) {
      return;
    }
    try {
      this.budget.set(this.budgetsApi.markSent(current.id));
      this.message.set('Orçamento marcado como enviado. Use imprimir/PDF ou compartilhe o link.');
      this.shareHint();
    } catch (error) {
      this.message.set(error instanceof Error ? error.message : 'Falha ao enviar.');
    }
  }

  protected accept(): void {
    const current = this.budget();
    if (!current) {
      return;
    }
    try {
      this.budget.set(this.budgetsApi.markAccepted(current.id));
      this.message.set('Orçamento aceito. Próximo passo: gerar pedido ou ordem de compra.');
    } catch (error) {
      this.message.set(error instanceof Error ? error.message : 'Falha ao aceitar.');
    }
  }

  protected convert(target: 'order' | 'purchase_order'): void {
    const current = this.budget();
    if (!current) {
      return;
    }
    const label = target === 'order' ? 'pedido' : 'ordem de compra';
    if (!confirm(`Converter este orçamento em ${label}? Depois disso ele não poderá ser editado.`)) {
      return;
    }
    try {
      this.budget.set(this.budgetsApi.convertTo(current.id, target));
      this.message.set(`Convertido em ${label}.`);
    } catch (error) {
      this.message.set(error instanceof Error ? error.message : 'Falha ao converter.');
    }
  }

  protected remove(): void {
    const current = this.budget();
    if (!current || !confirm(`Excluir o orçamento "${current.title}"?`)) {
      return;
    }
    try {
      this.budgetsApi.remove(current.id);
      void this.router.navigate(['/orcamentos']);
    } catch (error) {
      this.message.set(error instanceof Error ? error.message : 'Falha ao excluir.');
    }
  }

  private reload(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      void this.router.navigate(['/orcamentos']);
      return;
    }
    const existing = this.budgetsApi.getById(id);
    if (!existing) {
      void this.router.navigate(['/orcamentos']);
      return;
    }
    this.budget.set(existing);
  }

  private shareHint(): void {
    const text = `Orçamento: ${this.budget()?.title ?? ''}`;
    if (navigator.share) {
      void navigator.share({ title: 'Orçamento', text }).catch(() => undefined);
    } else if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text);
    }
  }
}
