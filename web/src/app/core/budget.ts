import { Injectable, signal } from '@angular/core';
import { calculateTotals, createId } from './budget-math';
import { Budget, BudgetLine, BudgetTotals, CatalogItem } from './models';

const STORAGE_KEY = 'orcamento.budgets.v1';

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
      createdAt: now,
      updatedAt: now,
      lines: partial?.lines ? structuredClone(partial.lines) : [],
    };
    this.budgetsSignal.update((items) => [budget, ...items]);
    this.persist();
    return budget;
  }

  save(budget: Budget): Budget {
    const updated: Budget = {
      ...budget,
      title: budget.title.trim() || 'Orçamento sem título',
      clientName: budget.clientName.trim(),
      clientPhone: budget.clientPhone.trim(),
      clientAddress: budget.clientAddress.trim(),
      notes: budget.notes.trim(),
      updatedAt: new Date().toISOString(),
      lines: budget.lines.map((line) => ({ ...line })),
    };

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
    return updated;
  }

  remove(id: string): void {
    this.budgetsSignal.update((items) => items.filter((item) => item.id !== id));
    this.persist();
  }

  totals(budget: Budget): BudgetTotals {
    return calculateTotals(budget.lines);
  }

  lineFromCatalog(item: CatalogItem, quantity = 1): BudgetLine {
    return {
      id: createId('line'),
      kind: item.kind,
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

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.budgetsSignal()));
  }

  private readStorage(): Budget[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw) as Budget[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
