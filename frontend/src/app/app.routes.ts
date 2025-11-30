import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Route par défaut
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },

  // Routes publiques (sans protection)
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./components/register/register').then(m => m.RegisterComponent)
  },

  // Routes protégées (avec authGuard)
  {
    path: 'employees',
    loadComponent: () => import('./components/employee-list/employee-list').then(m => m.EmployeeListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'employees/add',
    loadComponent: () => import('./components/employee-add/employee-add').then(m => m.EmployeeAddComponent),
    canActivate: [authGuard]
  },
  {
    path: 'employees/edit/:id',
    loadComponent: () => import('./components/employee-edit/employee-edit').then(m => m.EmployeeEditComponent),
    canActivate: [authGuard]
  },
  {
    path: 'employees/details/:id',
    loadComponent: () => import('./components/employee-details/employee-details').then(m => m.EmployeeDetailsComponent),
    canActivate: [authGuard]
  },

  // Route 404
  {
    path: '**',
    redirectTo: '/login'
  }
];
