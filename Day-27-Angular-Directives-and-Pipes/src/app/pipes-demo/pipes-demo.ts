import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, UpperCasePipe } from '@angular/common';
import { STUDENTS } from '../student-data';

// Exercise 4: built-in pipes transform a value for DISPLAY only; the data does not change
@Component({
  selector: 'app-pipes-demo',
  imports: [UpperCasePipe, LowerCasePipe, DatePipe, CurrencyPipe, DecimalPipe],
  templateUrl: './pipes-demo.html',
})
export class PipesDemo {
  students = STUDENTS;
  average = STUDENTS.reduce((sum, s) => sum + s.marks, 0) / STUDENTS.length;
}
