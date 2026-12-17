// Same shape as the Spring Boot student-service JSON
export interface Student {
  studentId: number;
  courseIds?: number[];   // the backend also returns the ids of the courses (used on a later day)
  studentName: string;
  department: string;
  email: string;
}
export type NewStudent = Omit<Student, 'studentId' | 'courseIds'>;
