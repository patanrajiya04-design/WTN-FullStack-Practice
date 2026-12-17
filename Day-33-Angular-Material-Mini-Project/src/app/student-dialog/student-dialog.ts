import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { NewStudent, Student } from '../student.model';

@Component({
  selector: 'app-student-dialog',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './student-dialog.html',
})
export class StudentDialog {
  private fb = inject(FormBuilder);
  private ref = inject(MatDialogRef<StudentDialog, NewStudent>);
  data = inject<Student | null>(MAT_DIALOG_DATA);          // the student being edited, or null when adding

  departments = ['CSE', 'ECE', 'IT', 'MECH'];
  form = this.fb.nonNullable.group({
    studentName: [this.data?.studentName ?? '', [Validators.required, Validators.minLength(3)]],
    department: [this.data?.department ?? '', Validators.required],
    email: [this.data?.email ?? '', [Validators.required, Validators.email]],
  });

  save(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.ref.close({ studentName: v.studentName.trim(), department: v.department, email: v.email.trim() });
  }
}
