import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentApiService, describeError } from '../../student-api.service';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule],
  templateUrl: './add-student.html',
})
export class AddStudent {
  private api = inject(StudentApiService);
  private router = inject(Router);

  studentName = '';
  department = 'CSE';
  email = '';
  saving = signal(false);
  error = signal('');

  save(): void {
    this.saving.set(true);
    this.error.set('');
    this.api.addStudent({ studentName: this.studentName.trim(), department: this.department, email: this.email.trim() }).subscribe({
      next: () => { this.saving.set(false); this.router.navigate(['/students']); },
      error: (e) => { this.saving.set(false); this.error.set(describeError(e)); },
    });
  }
}
