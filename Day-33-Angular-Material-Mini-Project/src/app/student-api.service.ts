import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NewStudent, Student } from './student.model';

// Exercise 4: all four CRUD operations against the Spring Boot REST API
@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private http = inject(HttpClient);
  private base = '/api/students';

  getStudents(): Observable<Student[]> { return this.http.get<Student[]>(this.base); }                       // Read
  addStudent(s: NewStudent): Observable<Student> { return this.http.post<Student>(this.base, s); }          // Create
  updateStudent(id: number, s: NewStudent): Observable<Student> { return this.http.put<Student>(`${this.base}/${id}`, s); }  // Update
  deleteStudent(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/${id}`); }      // Delete
}

export function describeError(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) return 'Something went wrong.';
  const body = error.error as { message?: string } | null;
  if (body && typeof body === 'object' && body.message) return body.message;
  if (error.status === 0 || error.status === 502 || error.status === 504) {
    return 'Cannot reach the backend. Is the API gateway running on port 8080?';
  }
  if (error.status === 503) return 'The service is starting or unavailable. Please try again in a moment.';
  return `Request failed (${error.status}).`;
}
