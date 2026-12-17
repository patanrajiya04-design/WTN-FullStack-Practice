export interface StudentRecord {
  id: number;
  name: string;
  department: string;
  marks: number;
  fee: number;
  joined: Date;
}

export const STUDENTS: StudentRecord[] = [
  { id: 1, name: 'Rajiya Patan', department: 'CSE', marks: 92, fee: 85000, joined: new Date(2023, 5, 15) },
  { id: 2, name: 'Ravi Kumar', department: 'ECE', marks: 71, fee: 82000.5, joined: new Date(2024, 6, 1) },
  { id: 3, name: 'Sneha Reddy', department: 'CSE', marks: 85, fee: 85000, joined: new Date(2023, 5, 15) },
  { id: 4, name: 'Aisha Khan', department: 'IT', marks: 64, fee: 79000, joined: new Date(2025, 5, 20) },
  { id: 5, name: 'Kiran Rao', department: 'MECH', marks: 38, fee: 76500.75, joined: new Date(2025, 5, 20) },
];
