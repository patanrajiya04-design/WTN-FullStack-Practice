import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { StudentsPage } from './students/students';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: Dashboard },
  { path: 'students', component: StudentsPage },
  { path: '**', redirectTo: 'dashboard' },
];
