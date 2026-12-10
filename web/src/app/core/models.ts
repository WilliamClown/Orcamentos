export type LineKind = 'labor' | 'product';

export type Unit =
  | 'hora'
  | 'dia'
  | 'm2'
  | 'm3'
  | 'unidade'
  | 'kg'
  | 'saco'
  | 'lata';

/** Ciclo do orçamento até virar pedido / ordem de compra. */
export type BudgetStatus =
  | 'draft'
  | 'saved'
  | 'sent'
  | 'accepted'
  | 'order'
  | 'purchase_order';

export interface CatalogItem {
  id: string;
  kind: LineKind;
  name: string;
  description: string;
  unit: Unit;
  unitPrice: number;
  active: boolean;
}

export interface BudgetLine {
  id: string;
  kind: LineKind;
  catalogItemId?: string;
  description: string;
  unit: Unit;
  quantity: number;
  unitPrice: number;
}

export interface Budget {
  id: string;
  title: string;
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  notes: string;
  status: BudgetStatus;
  createdAt: string;
  updatedAt: string;
  sentAt?: string;
  acceptedAt?: string;
  convertedAt?: string;
  lines: BudgetLine[];
}

export interface BudgetTotals {
  labor: number;
  products: number;
  grand: number;
}

export interface ReportSummary {
  budgetCount: number;
  openCount: number;
  sentCount: number;
  acceptedCount: number;
  convertedCount: number;
  productCount: number;
  serviceCount: number;
  openValue: number;
  sentValue: number;
  convertedValue: number;
  laborValue: number;
  productValue: number;
}
