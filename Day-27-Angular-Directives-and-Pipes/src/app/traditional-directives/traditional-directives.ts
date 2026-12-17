import { Component } from '@angular/core';
import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { STUDENTS } from '../student-data';

// Exercise 2: the OLD structural directives *ngIf, *ngFor, *ngSwitch.
// They still work and appear in many existing projects, but new code should use @if, @for, @switch.
@Component({
  selector: 'app-traditional-directives',
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './traditional-directives.html',
})
export class TraditionalDirectives {
  students = STUDENTS;
  show = true;
  department = 'CSE';
  departments = ['CSE', 'ECE', 'IT', 'MECH'];
  next(): void {
    this.department = this.departments[(this.departments.indexOf(this.department) + 1) % this.departments.length];
  }
  // trackBy tells *ngFor how to recognise the same student between renders (like "track" in @for)
  trackById(_index: number, s: { id: number }): number { return s.id; }
}
