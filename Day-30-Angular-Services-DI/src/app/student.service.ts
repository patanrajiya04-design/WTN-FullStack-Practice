import { Injectable } from '@angular/core';
import { StudentRecord } from './student.model';

// Exercise 1 and 2: the data and the logic now live in a SERVICE, not in a component.
// providedIn: 'root' means Angular creates exactly ONE instance and shares it everywhere.
@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: StudentRecord[] = [
    { id: 1, name: 'Rajiya Patan', department: 'CSE', marks: 92 },
    { id: 2, name: 'Ravi Kumar', department: 'ECE', marks: 71 },
    { id: 3, name: 'Sneha Reddy', department: 'CSE', marks: 85 },
  ];
  private nextId = 4;

  // Exercise 4
  getStudents(): StudentRecord[] {
    return [...this.students];                       // a copy, so callers cannot change our list by accident
  }
  getStudentById(id: number): StudentRecord | undefined {
    return this.students.find((s) => s.id === id);
  }
  addStudent(student: Omit<StudentRecord, 'id'>): StudentRecord {
    if (!student.name.trim()) throw new Error('Name is required');
    const created: StudentRecord = { ...student, id: this.nextId++ };
    this.students.push(created);
    return created;
  }
  updateStudent(id: number, changes: Partial<Omit<StudentRecord, 'id'>>): StudentRecord {
    const index = this.students.findIndex((s) => s.id === id);
    if (index < 0) throw new Error(`Student ${id} not found`);
    this.students[index] = { ...this.students[index], ...changes };
    return this.students[index];
  }
  deleteStudent(id: number): void {
    const before = this.students.length;
    this.students = this.students.filter((s) => s.id !== id);
    if (this.students.length === before) throw new Error(`Student ${id} not found`);
  }
}
