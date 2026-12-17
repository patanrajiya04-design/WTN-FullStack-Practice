import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { StudentsPage } from './pages/students/students';
import { StudentDetail } from './pages/student-detail/student-detail';
import { AddStudent } from './pages/add-student/add-student';

// Exercise 1: the four routes. ":id" is a route parameter (Exercise 3: dynamic routing).
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home },
  { path: 'students', component: StudentsPage },
  { path: 'students/:id', component: StudentDetail },
  { path: 'add-student', component: AddStudent },
  { path: '**', redirectTo: 'home' },
];
