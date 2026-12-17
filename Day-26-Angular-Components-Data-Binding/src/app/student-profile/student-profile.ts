import { Component } from '@angular/core';

interface Profile {
  id: number;
  name: string;
  department: string;
  email: string;
  semester: number;
  marks: number;
  skills: string[];
}

// Exercise 6: a Student Profile page
@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.html',
})
export class StudentProfile {
  profile: Profile = {
    id: 1,
    name: 'Rajiya Patan',
    department: 'Computer Science and Engineering',
    email: 'rajiya@example.com',
    semester: 6,
    marks: 92,
    skills: ['Java', 'Spring Boot', 'MySQL', 'Angular'],
  };

  get initials(): string {
    return this.profile.name.split(' ').map((part) => part[0]).join('');
  }
}
