import { Injectable } from '@angular/core';
import { CatalogItem } from './models';

const CATALOG: CatalogItem[] = [
  {
    id: 'labor-assentamento-piso',
    kind: 'labor',
    name: 'Assentamento de piso cerâmico',
    description: 'Inclui nivelamento e junta padrão',
    unit: 'm2',
    unitPrice: 45,
  },
  {
    id: 'labor-alvenaria',
    kind: 'labor',
    name: 'Alvenaria de vedação',
    description: 'Levantamento de parede com tijolo',
    unit: 'm2',
    unitPrice: 68,
  },
  {
    id: 'labor-reboco',
    kind: 'labor',
    name: 'Chapisco e reboco',
    description: 'Acabamento de parede interna',
    unit: 'm2',
    unitPrice: 38,
  },
  {
    id: 'labor-diaria-pedreiro',
    kind: 'labor',
    name: 'Diária de pedreiro',
    description: 'Jornada de 8 horas com ferramentas',
    unit: 'dia',
    unitPrice: 280,
  },
  {
    id: 'labor-hora-ajudante',
    kind: 'labor',
    name: 'Hora de ajudante',
    description: 'Apoio em carga e limpeza',
    unit: 'hora',
    unitPrice: 25,
  },
  {
    id: 'product-cimento',
    kind: 'product',
    name: 'Cimento CP-II 50kg',
    description: 'Saco para argamassa e concreto',
    unit: 'saco',
    unitPrice: 36.9,
  },
  {
    id: 'product-argamassa',
    kind: 'product',
    name: 'Argamassa AC-II 20kg',
    description: 'Para assentamento cerâmico',
    unit: 'saco',
    unitPrice: 28.9,
  },
  {
    id: 'product-tijolo',
    kind: 'product',
    name: 'Tijolo cerâmico 9x19x29',
    description: 'Unidade para alvenaria',
    unit: 'unidade',
    unitPrice: 1.45,
  },
  {
    id: 'product-areia',
    kind: 'product',
    name: 'Areia média lavada',
    description: 'Metro cúbico',
    unit: 'm3',
    unitPrice: 120,
  },
  {
    id: 'product-tinta',
    kind: 'product',
    name: 'Tinta acrílica 18L',
    description: 'Látex para área interna',
    unit: 'lata',
    unitPrice: 289,
  },
];

@Injectable({ providedIn: 'root' })
export class Catalog {
  list(kind?: CatalogItem['kind']): CatalogItem[] {
    if (!kind) {
      return [...CATALOG];
    }
    return CATALOG.filter((item) => item.kind === kind);
  }

  getById(id: string): CatalogItem | undefined {
    return CATALOG.find((item) => item.id === id);
  }
}
