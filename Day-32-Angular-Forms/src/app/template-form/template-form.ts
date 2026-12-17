import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { StudentApiService, describeError } from '../student-api.service';

// Exercise 1: TEMPLATE-DRIVEN form. The rules are written as attributes in the HTML.
@Component({
  selector: 'app-template-form',
  imports: [FormsModule],
  templateUrl: './template-form.html',
})
export class TemplateForm {
  private api = inject(StudentApiService);
  model = { studentName: '', department: '', email: '' };
  message = signal('');
  error = signal('');

  submit(form: NgForm): void {
    if (form.invalid) return;                            // the browser-side check
    this.message.set(''); this.error.set('');
    this.api.addStudent({ ...this.model, studentName: this.model.studentName.trim() }).subscribe({
      next: (s) => { this.message.set(`Saved ${s.studentName} with id ${s.studentId}`); form.resetForm({ department: '' }); },
      error: (e) => this.error.set(describeError(e)),
    });
  }
}
