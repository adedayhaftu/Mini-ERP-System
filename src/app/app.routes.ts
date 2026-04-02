import { Routes } from '@angular/router';
// import { authGuard } from './core/guards/auth-guard'
import { EmployeeList } from './modules/employees/employee-list/employee-list'

export const routes: Routes = [
  { 
    path: 'employees', 
    component: EmployeeList, 
    // canActivate: [authGuard] 
  },
 
  { path: '', redirectTo: '/employees', pathMatch: 'full' },

  { path: '**', redirectTo: '/employees' }
];



