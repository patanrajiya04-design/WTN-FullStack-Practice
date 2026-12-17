import { Component } from '@angular/core';
import { LogService } from '../log.service';
import { StudentRecord } from '../student.model';
import { StudentView } from '../student-view/student-view';

// The parent: it creates and destroys the child so we can watch the whole lifecycle.
@Component({
  selector: 'app-lifecycle-demo',
  imports: [StudentView],
  templateUrl: './lifecycle-demo.html',
})
export class LifecycleDemo {
  visible = true;
  student: StudentRecord = { id: 1, name: 'Rajiya Patan', department: 'CSE', marks: 92 };
  constructor(private log: LogService) {}

  toggle(): void { this.visible = !this.visible; }
  addMark(): void { this.student = { ...this.student, marks: this.student.marks + 1 }; }   // a NEW object, so the input changes
  clearLog(): void { this.log.clear(); }
}
