import { Routes } from '@angular/router';
import { BudgetEditor } from './pages/budget-editor/budget-editor';
import { BudgetList } from './pages/budget-list/budget-list';
import { BudgetPreview } from './pages/budget-preview/budget-preview';
import { Dashboard } from './pages/dashboard/dashboard';
import { ProductList } from './pages/product-list/product-list';
import { Reports } from './pages/reports/reports';
import { ServiceList } from './pages/service-list/service-list';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Dashboard },
  { path: 'orcamentos', component: BudgetList },
  { path: 'orcamentos/:id/editar', component: BudgetEditor },
  { path: 'orcamentos/:id', component: BudgetPreview },
  { path: 'produtos', component: ProductList },
  { path: 'servicos', component: ServiceList },
  { path: 'relatorios', component: Reports },
  { path: '**', redirectTo: '' },
];
