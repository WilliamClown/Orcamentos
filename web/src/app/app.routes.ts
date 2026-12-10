import { Routes } from '@angular/router';
import { BudgetEditor } from './pages/budget-editor/budget-editor';
import { BudgetList } from './pages/budget-list/budget-list';
import { BudgetPreview } from './pages/budget-preview/budget-preview';

export const routes: Routes = [
  { path: '', component: BudgetList },
  { path: 'orcamentos/:id/editar', component: BudgetEditor },
  { path: 'orcamentos/:id', component: BudgetPreview },
  { path: '**', redirectTo: '' },
];
