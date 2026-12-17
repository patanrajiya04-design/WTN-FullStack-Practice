import { Component, DoCheck, inject } from '@angular/core';
import { StudentService } from '../student.service';

// A SECOND component that also injects the SAME service instance.
// This is why services are used to share data between components.
@Component({
  selector: 'app-student-summary',
  templateUrl: './student-summary.html',
})
export class StudentSummary implements DoCheck {
  private service = inject(StudentService);
  count = 0;
  average = 0;
  top = '';

  ngDoCheck(): void {                                  // re-read the shared service on each check
    const all = this.service.getStudents();
    this.count = all.length;
    this.average = all.length ? all.reduce((s, x) => s + x.marks, 0) / all.length : 0;
    this.top = all.length ? all.reduce((a, b) => (b.marks > a.marks ? b : a)).name : '-';
  }
}
