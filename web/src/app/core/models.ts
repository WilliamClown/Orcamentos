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

export interface CatalogItem {
  id: string;
  kind: LineKind;
  name: string;
  description: string;
  unit: Unit;
  unitPrice: number;
}

export interface BudgetLine {
  id: string;
  kind: LineKind;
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
  createdAt: string;
  updatedAt: string;
  lines: BudgetLine[];
}

export interface BudgetTotals {
  labor: number;
  products: number;
  grand: number;
}
