import { Budget, BudgetStatus } from './models';

const OPEN_STATUSES: readonly BudgetStatus[] = ['draft', 'saved', 'sent', 'accepted'];

export const BUDGET_STATUS_LABEL: Record<BudgetStatus, string> = {
  draft: 'Rascunho',
  saved: 'Salvo',
  sent: 'Enviado',
  accepted: 'Aceito',
  order: 'Pedido',
  purchase_order: 'Ordem de compra',
};

/** Orçamento ainda editável/excluível (não virou pedido nem OC). */
export function isBudgetMutable(status: BudgetStatus): boolean {
  return status !== 'order' && status !== 'purchase_order';
}

export function canSendBudget(status: BudgetStatus): boolean {
  return status === 'draft' || status === 'saved' || status === 'sent';
}

export function canAcceptBudget(status: BudgetStatus): boolean {
  return status === 'saved' || status === 'sent' || status === 'accepted';
}

export function canConvertBudget(status: BudgetStatus): boolean {
  return status === 'accepted';
}

export function isConvertedBudget(status: BudgetStatus): boolean {
  return status === 'order' || status === 'purchase_order';
}

export function isOpenBudget(status: BudgetStatus): boolean {
  return OPEN_STATUSES.includes(status);
}

export function normalizeBudgetStatus(status: BudgetStatus | undefined): BudgetStatus {
  return status ?? 'saved';
}

export function withDefaultStatus(budget: Budget): Budget {
  return {
    ...budget,
    status: normalizeBudgetStatus(budget.status),
  };
}
