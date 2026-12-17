import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentApiService, describeError } from '../student-api.service';

// Exercise 2 and 3: REACTIVE form. The rules are written in TypeScript.
@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
})
export class ReactiveRegistration {
  private fb = inject(FormBuilder);
  private api = inject(StudentApiService);

  form = this.fb.nonNullable.group({
    studentName: ['', [Validators.required, Validators.minLength(3)]],                       // Required + MinLength
    email: ['', [Validators.required, Validators.email]],                                    // Email
    phone: ['', [Validators.required, Validators.pattern(/^[6-9][0-9]{9}$/)]],               // Pattern: 10 digits starting 6-9
    department: ['', Validators.required],
    semester: [1, [Validators.required, Validators.min(1), Validators.max(8)]],              // Min and Max
  });

  message = signal('');
  error = signal('');
  submitted = signal(false);

  get f() { return this.form.controls; }

  // true when we should show the message for this field
  show(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.message.set(''); this.error.set('');
    const v = this.form.getRawValue();
    // Exercise 5: only the fields the backend stores are sent. phone and semester are validated here, for practice.
    this.api.addStudent({ studentName: v.studentName.trim(), department: v.department, email: v.email.trim() }).subscribe({
      next: (s) => {
        this.message.set(`Saved ${s.studentName} with id ${s.studentId}`);
        this.form.reset({ semester: 1 });
        this.submitted.set(false);
      },
      error: (e) => this.error.set(describeError(e)),
    });
  }
}
