import { Injectable, signal } from '@angular/core';
import { calculateTotals, createId } from './budget-math';
import {
  canAcceptBudget,
  canConvertBudget,
  canSendBudget,
  isBudgetMutable,
  withDefaultStatus,
} from './budget-status';
import {
  Budget,
  BudgetLine,
  BudgetStatus,
  BudgetTotals,
  CatalogItem,
  ReportSummary,
} from './models';

const STORAGE_KEY = 'orcamento.budgets.v2';
const LEGACY_STORAGE_KEY = 'orcamento.budgets.v1';

@Injectable({ providedIn: 'root' })
export class BudgetService {
  private readonly budgetsSignal = signal<Budget[]>(this.readStorage());

  readonly budgets = this.budgetsSignal.asReadonly();

  list(): Budget[] {
    return this.budgetsSignal();
  }

  getById(id: string): Budget | undefined {
    return this.budgetsSignal().find((budget) => budget.id === id);
  }

  createDraft(partial?: Partial<Budget>): Budget {
    const now = new Date().toISOString();
    const budget: Budget = {
      id: createId('orc'),
      title: partial?.title?.trim() || 'Novo orçamento',
      clientName: partial?.clientName?.trim() || '',
      clientPhone: partial?.clientPhone?.trim() || '',
      clientAddress: partial?.clientAddress?.trim() || '',
      notes: partial?.notes?.trim() || '',
      status: 'draft',
      createdAt: now,
      updatedAt: now,
      lines: partial?.lines ? structuredClone(partial.lines) : [],
    };
    this.budgetsSignal.update((items) => [budget, ...items]);
    this.persist();
    return budget;
  }

  save(budget: Budget): Budget {
    if (!isBudgetMutable(budget.status)) {
      throw new Error('Orçamento convertido não pode ser alterado.');
    }

    const nextStatus: BudgetStatus =
      budget.status === 'draft' ? 'saved' : budget.status;

    const updated: Budget = {
      ...budget,
      title: budget.title.trim() || 'Orçamento sem título',
      clientName: budget.clientName.trim(),
      clientPhone: budget.clientPhone.trim(),
      clientAddress: budget.clientAddress.trim(),
      notes: budget.notes.trim(),
      status: nextStatus,
      updatedAt: new Date().toISOString(),
      lines: budget.lines.map((line) => ({ ...line })),
    };

    this.upsert(updated);
    return updated;
  }

  markSent(id: string): Budget {
    const current = this.require(id);
    if (!canSendBudget(current.status) || !isBudgetMutable(current.status)) {
      throw new Error('Este orçamento não pode ser enviado.');
    }
    const updated: Budget = {
      ...current,
      status: 'sent',
      sentAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.upsert(updated);
    return updated;
  }

  markAccepted(id: string): Budget {
    const current = this.require(id);
    if (!canAcceptBudget(current.status) || !isBudgetMutable(current.status)) {
      throw new Error('Este orçamento não pode ser aceito.');
    }
    const updated: Budget = {
      ...current,
      status: 'accepted',
      acceptedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.upsert(updated);
    return updated;
  }

  convertTo(id: string, target: 'order' | 'purchase_order'): Budget {
    const current = this.require(id);
    if (!canConvertBudget(current.status)) {
      throw new Error('Só orçamentos aceitos viram pedido ou ordem de compra.');
    }
    const updated: Budget = {
      ...current,
      status: target,
      convertedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.upsert(updated);
    return updated;
  }

  remove(id: string): void {
    const current = this.require(id);
    if (!isBudgetMutable(current.status)) {
      throw new Error('Pedido/ordem de compra não pode ser excluído por aqui.');
    }
    this.budgetsSignal.update((items) => items.filter((item) => item.id !== id));
    this.persist();
  }

  totals(budget: Budget): BudgetTotals {
    return calculateTotals(budget.lines);
  }

  reportSummary(productCount: number, serviceCount: number): ReportSummary {
    const budgets = this.budgetsSignal();
    let openCount = 0;
    let sentCount = 0;
    let acceptedCount = 0;
    let convertedCount = 0;
    let openValue = 0;
    let sentValue = 0;
    let convertedValue = 0;
    let laborValue = 0;
    let productValue = 0;

    for (const budget of budgets) {
      const totals = this.totals(budget);
      laborValue += totals.labor;
      productValue += totals.products;

      switch (budget.status) {
        case 'draft':
        case 'saved':
          openCount += 1;
          openValue += totals.grand;
          break;
        case 'sent':
          sentCount += 1;
          sentValue += totals.grand;
          break;
        case 'accepted':
          acceptedCount += 1;
          openValue += totals.grand;
          break;
        case 'order':
        case 'purchase_order':
          convertedCount += 1;
          convertedValue += totals.grand;
          break;
      }
    }

    return {
      budgetCount: budgets.length,
      openCount,
      sentCount,
      acceptedCount,
      convertedCount,
      productCount,
      serviceCount,
      openValue,
      sentValue,
      convertedValue,
      laborValue,
      productValue,
    };
  }

  lineFromCatalog(item: CatalogItem, quantity = 1): BudgetLine {
    return {
      id: createId('line'),
      kind: item.kind,
      catalogItemId: item.id,
      description: item.name,
      unit: item.unit,
      quantity,
      unitPrice: item.unitPrice,
    };
  }

  emptyLine(kind: BudgetLine['kind'] = 'labor'): BudgetLine {
    return {
      id: createId('line'),
      kind,
      description: '',
      unit: kind === 'labor' ? 'm2' : 'unidade',
      quantity: 1,
      unitPrice: 0,
    };
  }

  private require(id: string): Budget {
    const current = this.getById(id);
    if (!current) {
      throw new Error('Orçamento não encontrado.');
    }
    return current;
  }

  private upsert(updated: Budget): void {
    this.budgetsSignal.update((items) => {
      const index = items.findIndex((item) => item.id === updated.id);
      if (index === -1) {
        return [updated, ...items];
      }
      const next = [...items];
      next[index] = updated;
      return next;
    });
    this.persist();
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.budgetsSignal()));
  }

  private readStorage(): Budget[] {
    try {
      const raw =
        localStorage.getItem(STORAGE_KEY) ??
        localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw) as Budget[];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.map((budget) => withDefaultStatus(budget));
    } catch {
      return [];
    }
  }
}
