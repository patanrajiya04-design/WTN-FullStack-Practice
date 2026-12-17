import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { StudentsStore } from '../students-store';

// Exercise 3: the Student Management Dashboard
@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule, MatProgressBarModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  store = inject(StudentsStore);
  width(count: number): number {
    const max = Math.max(1, ...this.store.byDepartment().map((d) => d.count));
    return Math.round((count / max) * 100);
  }
}
