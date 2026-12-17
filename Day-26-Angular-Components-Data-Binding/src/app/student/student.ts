import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

// Exercise 1: StudentComponent. @Component tells Angular: this class is a component,
// its tag is <app-student> and its HTML is in student.html.
@Component({
  selector: 'app-student',
  imports: [FormsModule],          // FormsModule gives us [(ngModel)]
  templateUrl: './student.html',
})
export class Student {
  // data that the template can show
  studentName = 'Rajiya Patan';
  department = 'CSE';
  marks = 92;
  photoUrl = 'favicon.ico';
  isLocked = true;
  clicks = 0;
  lastEvent = '(nothing yet)';

  // methods that the template can call
  get result(): string {
    return this.marks >= 40 ? 'Pass' : 'Fail';
  }
  addMark(): void {
    if (this.marks < 100) this.marks += 1;
    this.clicks += 1;
  }
  toggleLock(): void {
    this.isLocked = !this.isLocked;
  }
  onTyping(event: Event): void {
    this.lastEvent = (event.target as HTMLInputElement).value;
  }
}
