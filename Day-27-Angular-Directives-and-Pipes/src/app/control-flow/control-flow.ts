import { Component } from '@angular/core';
import { STUDENTS } from '../student-data';

// Exercise 1: the NEW built-in control flow: @if, @for, @switch
@Component({
  selector: 'app-control-flow',
  templateUrl: './control-flow.html',
})
export class ControlFlow {
  students = STUDENTS;
  showList = true;
  grade = 'A';
  toggle(): void { this.showList = !this.showList; }
  cycleGrade(): void {
    const order = ['A', 'B', 'C', 'D'];
    this.grade = order[(order.indexOf(this.grade) + 1) % order.length];
  }
}
