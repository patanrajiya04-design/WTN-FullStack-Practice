import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NewStudent, Student } from './student.model';

// Exercise 4: HttpClient talks to the Spring Boot API Gateway.
// "/api" is forwarded by the Angular dev server to http://localhost:8080 (see proxy.conf.js).
@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private http = inject(HttpClient);
  private base = '/api/students';

  getStudents(): Observable<Student[]> { return this.http.get<Student[]>(this.base); }
  getStudent(id: number): Observable<Student> { return this.http.get<Student>(`${this.base}/${id}`); }
  addStudent(student: NewStudent): Observable<Student> { return this.http.post<Student>(this.base, student); }
  deleteStudent(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/${id}`); }
}

// Exercise 6: turn any HTTP failure into a sentence a person can read.
export function describeError(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) return 'Something went wrong.';
  const body = error.error as { message?: string } | null;
  if (body && typeof body === 'object' && body.message) return body.message;   // our Spring Boot error JSON
  if (error.status === 0 || error.status === 502 || error.status === 504) {
    return 'Cannot reach the backend. Is the API gateway running on port 8080?';
  }
  if (error.status === 503) return 'The service is starting or unavailable. Please try again in a moment.';
  if (error.status === 404) return 'That student was not found.';
  return `Request failed (${error.status}).`;
}
