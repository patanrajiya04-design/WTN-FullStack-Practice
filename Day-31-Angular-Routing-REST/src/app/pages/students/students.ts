import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentApiService, describeError } from '../../student-api.service';
import { Student } from '../../student.model';

@Component({
  selector: 'app-students',
  imports: [RouterLink],
  templateUrl: './students.html',
})
export class StudentsPage implements OnInit {
  private api = inject(StudentApiService);

  // signals: values that tell Angular to redraw the screen when they change
  students = signal<Student[]>([]);
  loading = signal(true);
  error = signal('');
  message = signal('');

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.error.set('');
    this.api.getStudents().subscribe({
      next: (list) => { this.students.set(list); this.loading.set(false); },
      error: (e) => { this.error.set(describeError(e)); this.students.set([]); this.loading.set(false); },
    });
  }

  remove(student: Student): void {
    this.api.deleteStudent(student.studentId).subscribe({
      next: () => { this.message.set(`Deleted ${student.studentName}`); this.load(); },
      error: (e) => this.error.set(describeError(e)),
    });
  }
}
