import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CatalogStore } from '../../core/catalog-store';
import { CatalogItem, Unit } from '../../core/models';
import { BrlCurrencyPipe } from '../../shared/brl-currency-pipe';

@Component({
  selector: 'app-product-list',
  imports: [FormsModule, BrlCurrencyPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  private readonly catalog = inject(CatalogStore);

  protected readonly units = this.catalog.units;
  protected readonly products = computed(() => this.catalog.list('product'));
  protected readonly draft = signal(this.catalog.emptyDraft('product'));
  protected readonly editingId = signal<string | null>(null);

  protected startCreate(): void {
    this.editingId.set(null);
    this.draft.set(this.catalog.emptyDraft('product'));
  }

  protected startEdit(item: CatalogItem): void {
    this.editingId.set(item.id);
    this.draft.set({
      kind: 'product',
      name: item.name,
      description: item.description,
      unit: item.unit,
      unitPrice: item.unitPrice,
      active: item.active,
    });
  }

  protected patch<K extends keyof Omit<CatalogItem, 'id'>>(
    key: K,
    value: Omit<CatalogItem, 'id'>[K],
  ): void {
    this.draft.update((current) => ({ ...current, [key]: value }));
  }

  protected save(): void {
    const current = this.draft();
    if (!current.name.trim()) {
      return;
    }
    const editingId = this.editingId();
    if (editingId) {
      this.catalog.update({ id: editingId, ...current, kind: 'product' });
    } else {
      this.catalog.create({ ...current, kind: 'product' });
    }
    this.startCreate();
  }

  protected remove(item: CatalogItem): void {
    if (confirm(`Excluir o produto "${item.name}"?`)) {
      this.catalog.remove(item.id);
      if (this.editingId() === item.id) {
        this.startCreate();
      }
    }
  }

  protected setUnit(unit: Unit): void {
    this.patch('unit', unit);
  }
}
