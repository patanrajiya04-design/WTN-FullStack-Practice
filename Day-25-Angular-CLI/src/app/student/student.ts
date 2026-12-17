import { Component } from '@angular/core';

interface StudentRecord {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-student',
  templateUrl: './student.html',
})
export class Student {
  students: StudentRecord[] = [
    { id: 1, name: 'Rajiya Patan', department: 'CSE', marks: 92 },
    { id: 2, name: 'Ravi Kumar', department: 'ECE', marks: 71 },
    { id: 3, name: 'Sneha Reddy', department: 'CSE', marks: 85 },
    { id: 4, name: 'Aisha Khan', department: 'IT', marks: 64 },
    { id: 5, name: 'Kiran Rao', department: 'MECH', marks: 38 },
  ];
}
