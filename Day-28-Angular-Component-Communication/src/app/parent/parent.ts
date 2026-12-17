import { Component } from '@angular/core';
import { ChildComponent } from '../child/child';
import { StudentCard } from '../student-card/student-card';
import { StudentRecord } from '../student.model';

// Exercise 1: ParentComponent. It owns the data and listens to its children.
@Component({
  selector: 'app-parent',
  imports: [ChildComponent, StudentCard],
  templateUrl: './parent.html',
})
export class ParentComponent {
  students: StudentRecord[] = [
    { id: 1, name: 'Rajiya Patan', department: 'CSE', marks: 92 },
    { id: 2, name: 'Ravi Kumar', department: 'ECE', marks: 71 },
    { id: 3, name: 'Sneha Reddy', department: 'CSE', marks: 85 },
    { id: 4, name: 'Aisha Khan', department: 'IT', marks: 64 },
    { id: 5, name: 'Kiran Rao', department: 'MECH', marks: 38 },
  ];
  featured: StudentRecord = this.students[0];
  selected: StudentRecord | null = null;     // filled by the child through @Output
  messages: string[] = [];

  // Exercise 3: this method runs when the child EMITS an event
  onStudentSelected(student: StudentRecord): void {
    this.selected = student;
    this.messages.unshift(`Parent received: ${student.name}`);
  }
  nextFeatured(): void {
    const next = this.students[(this.students.indexOf(this.featured) + 1) % this.students.length];
    this.featured = next;                    // changing the object here changes the child's @Input
  }
}
