import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CatalogStore } from '../../core/catalog-store';
import { CatalogItem, Unit } from '../../core/models';
import { BrlCurrencyPipe } from '../../shared/brl-currency-pipe';

@Component({
  selector: 'app-service-list',
  imports: [FormsModule, BrlCurrencyPipe],
  templateUrl: './service-list.html',
  styleUrl: './service-list.css',
})
export class ServiceList {
  private readonly catalog = inject(CatalogStore);

  protected readonly units = this.catalog.units;
  protected readonly services = computed(() => this.catalog.list('labor'));
  protected readonly draft = signal(this.catalog.emptyDraft('labor'));
  protected readonly editingId = signal<string | null>(null);

  protected startCreate(): void {
    this.editingId.set(null);
    this.draft.set(this.catalog.emptyDraft('labor'));
  }

  protected startEdit(item: CatalogItem): void {
    this.editingId.set(item.id);
    this.draft.set({
      kind: 'labor',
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
      this.catalog.update({ id: editingId, ...current, kind: 'labor' });
    } else {
      this.catalog.create({ ...current, kind: 'labor' });
    }
    this.startCreate();
  }

  protected remove(item: CatalogItem): void {
    if (confirm(`Excluir o serviço "${item.name}"?`)) {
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
