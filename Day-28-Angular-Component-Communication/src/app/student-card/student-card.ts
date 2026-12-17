import { Component, EventEmitter, Input, Output } from '@angular/core';
import { StudentRecord } from '../student.model';

// Exercise 4: a reusable StudentCard. Any parent can use <app-student-card [student]="..." />
@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.html',
})
export class StudentCard {
  @Input({ required: true }) student!: StudentRecord;
  @Input() highlight = false;
  @Output() picked = new EventEmitter<StudentRecord>();
}
