import { TestBed } from '@angular/core/testing';
import { StudentService } from './student.service';

describe('StudentService (no component needed)', () => {
  let service: StudentService;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('getStudents returns the three starting students', () => {
    expect(service.getStudents().length).toBe(3);
  });
  it('getStudentById finds one or returns undefined', () => {
    expect(service.getStudentById(2)?.name).toBe('Ravi Kumar');
    expect(service.getStudentById(99)).toBeUndefined();
  });
  it('addStudent gives a new id and validates the name', () => {
    expect(service.addStudent({ name: 'Aisha Khan', department: 'IT', marks: 64 }).id).toBe(4);
    expect(() => service.addStudent({ name: '  ', department: 'IT', marks: 1 })).toThrow('Name is required');
  });
  it('updateStudent changes only the given fields', () => {
    expect(service.updateStudent(1, { marks: 99 })).toEqual({ id: 1, name: 'Rajiya Patan', department: 'CSE', marks: 99 });
    expect(() => service.updateStudent(99, { marks: 1 })).toThrow('not found');
  });
  it('deleteStudent removes a student', () => {
    service.deleteStudent(3);
    expect(service.getStudents().length).toBe(2);
    expect(() => service.deleteStudent(3)).toThrow('not found');
  });
  it('the whole app shares one instance', () => {
    expect(TestBed.inject(StudentService)).toBe(service);
  });
});
