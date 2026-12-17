import { Component } from '@angular/core';
import { Student } from './student/student';
import { StudentProfile } from './student-profile/student-profile';

@Component({
  selector: 'app-root',
  imports: [Student, StudentProfile],
  templateUrl: './app.html',
})
export class App {}
