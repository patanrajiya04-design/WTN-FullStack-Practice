import { Component } from '@angular/core';
import { StudentList } from './student-list/student-list';
import { StudentSummary } from './student-summary/student-summary';

@Component({
  selector: 'app-root',
  imports: [StudentList, StudentSummary],
  templateUrl: './app.html',
})
export class App {}
