import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { STUDENTS } from '../student-data';

// Exercise 5: Student List with department filtering
@Component({
  selector: 'app-student-list',
  imports: [FormsModule],
  templateUrl: './student-list.html',
})
export class StudentList {
  students = STUDENTS;
  departments = ['All', ...new Set(STUDENTS.map((s) => s.department))];
  selected = 'All';

  get filtered() {
    return this.selected === 'All' ? this.students : this.students.filter((s) => s.department === this.selected);
  }
}
