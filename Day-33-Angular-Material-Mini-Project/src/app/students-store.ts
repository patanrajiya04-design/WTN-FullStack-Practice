import { Injectable, computed, inject, signal } from '@angular/core';
import { StudentApiService, describeError } from './student-api.service';
import { NewStudent, Student } from './student.model';

// One place that keeps the student list, so the Dashboard and the Students page always agree.
@Injectable({ providedIn: 'root' })
export class StudentsStore {
  private api = inject(StudentApiService);

  readonly students = signal<Student[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly message = signal('');

  readonly total = computed(() => this.students().length);
  readonly byDepartment = computed(() => {
    const counts = new Map<string, number>();
    for (const s of this.students()) counts.set(s.department, (counts.get(s.department) ?? 0) + 1);
    return [...counts.entries()].map(([department, count]) => ({ department, count })).sort((a, b) => b.count - a.count);
  });

  load(): void {
    this.loading.set(true);
    this.error.set('');
    this.api.getStudents().subscribe({
      next: (list) => { this.students.set(list); this.loading.set(false); },
      error: (e) => { this.students.set([]); this.error.set(describeError(e)); this.loading.set(false); },
    });
  }
  add(s: NewStudent): void {
    this.api.addStudent(s).subscribe({
      next: (created) => { this.message.set(`Added ${created.studentName} (id ${created.studentId})`); this.load(); },
      error: (e) => { this.message.set(''); this.error.set(describeError(e)); },
    });
  }
  update(id: number, s: NewStudent): void {
    this.api.updateStudent(id, s).subscribe({
      next: (u) => { this.message.set(`Updated ${u.studentName}`); this.load(); },
      error: (e) => { this.message.set(''); this.error.set(describeError(e)); },
    });
  }
  remove(student: Student): void {
    this.api.deleteStudent(student.studentId).subscribe({
      next: () => { this.message.set(`Deleted ${student.studentName}`); this.load(); },
      error: (e) => { this.message.set(''); this.error.set(describeError(e)); },
    });
  }
}
