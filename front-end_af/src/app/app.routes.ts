import { Routes } from '@angular/router';
import { Dashboard } from './componentes/dashboard/dashboard';
import { ListaTransacoes } from './componentes/lista-transacoes/lista-transacoes';
import { FormTransacao } from './componentes/form-transacao/form-transacao';

export const appRoutes: Routes = [
  { path: '', component: Dashboard },
  { path: 'transacoes', component: ListaTransacoes },
  { path: 'nova-transacao', component: FormTransacao },         // criação
  { path: 'nova-transacao/:id', component: FormTransacao }      // edição
];
