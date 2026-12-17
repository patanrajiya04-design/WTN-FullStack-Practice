import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentRecord } from '../student.model';
import { StudentService } from '../student.service';

// Exercise 3: the service is INJECTED. We never write "new StudentService()".
@Component({
  selector: 'app-student-list',
  imports: [FormsModule],
  templateUrl: './student-list.html',
})
export class StudentList {
  private service = inject(StudentService);          // modern way; the constructor way also works (see README)

  students: StudentRecord[] = this.service.getStudents();
  newName = '';
  newDepartment = 'CSE';
  newMarks = 60;
  editingId: number | null = null;
  message = '';
  error = '';

  refresh(): void { this.students = this.service.getStudents(); }

  add(): void {
    this.error = '';
    try {
      const created = this.service.addStudent({ name: this.newName, department: this.newDepartment, marks: this.newMarks });
      this.message = `Added ${created.name} with id ${created.id}`;
      this.newName = '';
      this.refresh();
    } catch (e) {
      this.message = '';
      this.error = (e as Error).message;
    }
  }
  addMark(s: StudentRecord): void {
    this.service.updateStudent(s.id, { marks: Math.min(100, s.marks + 5) });
    this.message = `Updated ${s.name}`;
    this.refresh();
  }
  remove(s: StudentRecord): void {
    this.service.deleteStudent(s.id);
    this.message = `Deleted ${s.name}`;
    this.refresh();
  }
}
