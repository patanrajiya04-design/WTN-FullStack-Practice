import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentApiService, describeError } from '../../student-api.service';
import { Student } from '../../student.model';

// Exercise 3: dynamic routing. The id comes from the address /students/:id
@Component({
  selector: 'app-student-detail',
  imports: [RouterLink],
  templateUrl: './student-detail.html',
})
export class StudentDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(StudentApiService);

  student = signal<Student | null>(null);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getStudent(id).subscribe({
      next: (s) => { this.student.set(s); this.loading.set(false); },
      error: (e) => { this.error.set(describeError(e)); this.loading.set(false); },
    });
  }
}
