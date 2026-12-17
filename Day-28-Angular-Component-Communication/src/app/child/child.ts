import { Component, EventEmitter, Input, Output } from '@angular/core';
import { StudentRecord } from '../student.model';

// Exercise 1: ChildComponent
@Component({
  selector: 'app-child',
  templateUrl: './child.html',
})
export class ChildComponent {
  // @Input: the parent PASSES the student down. Required, so the parent cannot forget it.
  @Input({ required: true }) student!: StudentRecord;

  // @Output + EventEmitter: the child SENDS the selected student up to the parent
  @Output() selected = new EventEmitter<StudentRecord>();

  select(): void {
    this.selected.emit(this.student);
  }
}
