import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { ComercianteList } from './components/comerciante-list/comerciante-list';
import { authGuard } from './guards/auth-guard';
import { ComercianteForm } from './components/comerciante-form/comerciante-form';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'comercioList', component: ComercianteList, canActivate: [authGuard] },
  { path: 'comercioForm', component: ComercianteForm, canActivate: [authGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

