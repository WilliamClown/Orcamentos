import { Injectable, signal } from '@angular/core';
import { createId } from './budget-math';
import { CatalogItem, LineKind, Unit } from './models';
import { SEED_CATALOG } from './seed-catalog';

const STORAGE_KEY = 'orcamento.catalog.v1';

@Injectable({ providedIn: 'root' })
export class CatalogStore {
  private readonly itemsSignal = signal<CatalogItem[]>(this.readStorage());

  readonly items = this.itemsSignal.asReadonly();

  list(kind?: LineKind, onlyActive = false): CatalogItem[] {
    return this.itemsSignal().filter((item) => {
      if (kind && item.kind !== kind) {
        return false;
      }
      if (onlyActive && !item.active) {
        return false;
      }
      return true;
    });
  }

  getById(id: string): CatalogItem | undefined {
    return this.itemsSignal().find((item) => item.id === id);
  }

  create(input: Omit<CatalogItem, 'id'>): CatalogItem {
    const item: CatalogItem = {
      ...input,
      id: createId(input.kind === 'labor' ? 'svc' : 'prd'),
      name: input.name.trim(),
      description: input.description.trim(),
      unitPrice: Math.max(0, input.unitPrice),
      active: input.active,
    };
    this.itemsSignal.update((items) => [item, ...items]);
    this.persist();
    return item;
  }

  update(item: CatalogItem): CatalogItem {
    const updated: CatalogItem = {
      ...item,
      name: item.name.trim(),
      description: item.description.trim(),
      unitPrice: Math.max(0, item.unitPrice),
    };
    this.itemsSignal.update((items) =>
      items.map((current) => (current.id === updated.id ? updated : current)),
    );
    this.persist();
    return updated;
  }

  remove(id: string): void {
    this.itemsSignal.update((items) => items.filter((item) => item.id !== id));
    this.persist();
  }

  emptyDraft(kind: LineKind): Omit<CatalogItem, 'id'> {
    return {
      kind,
      name: '',
      description: '',
      unit: kind === 'labor' ? 'm2' : 'unidade',
      unitPrice: 0,
      active: true,
    };
  }

  readonly units: Unit[] = [
    'hora',
    'dia',
    'm2',
    'm3',
    'unidade',
    'kg',
    'saco',
    'lata',
  ];

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.itemsSignal()));
  }

  private readStorage(): CatalogItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return structuredClone(SEED_CATALOG);
      }
      const parsed = JSON.parse(raw) as CatalogItem[];
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return structuredClone(SEED_CATALOG);
      }
      return parsed.map((item) => ({
        ...item,
        active: item.active ?? true,
      }));
    } catch {
      return structuredClone(SEED_CATALOG);
    }
  }
}
