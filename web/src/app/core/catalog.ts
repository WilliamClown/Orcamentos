import { Injectable, inject } from '@angular/core';
import { CatalogStore } from './catalog-store';
import { CatalogItem } from './models';

/** Compatível com usos antigos; preferir CatalogStore nas telas novas. */
@Injectable({ providedIn: 'root' })
export class Catalog {
  private readonly store = inject(CatalogStore);

  list(kind?: CatalogItem['kind']): CatalogItem[] {
    return this.store.list(kind, true);
  }

  getById(id: string): CatalogItem | undefined {
    return this.store.getById(id);
  }
}
