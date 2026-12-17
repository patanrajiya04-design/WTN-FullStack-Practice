import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Student } from './student/student';

// path -> component. The component is drawn where <router-outlet /> is.
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'students', component: Student },
  { path: '**', redirectTo: '' },
];
