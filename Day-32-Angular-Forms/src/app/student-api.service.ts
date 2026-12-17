import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface NewStudent { studentName: string; department: string; email: string; }
export interface Student extends NewStudent { studentId: number; courseIds?: number[]; }

@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private http = inject(HttpClient);
  addStudent(student: NewStudent): Observable<Student> { return this.http.post<Student>('/api/students', student); }
}

export function describeError(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) return 'Something went wrong.';
  const body = error.error as { message?: string } | null;
  if (body && typeof body === 'object' && body.message) return body.message;
  if (error.status === 0 || error.status === 502 || error.status === 504) {
    return 'Cannot reach the backend. Is the API gateway running on port 8080?';
  }
  return `Request failed (${error.status}).`;
}
