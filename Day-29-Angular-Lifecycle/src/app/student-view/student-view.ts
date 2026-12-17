import {
  AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit,
  Component, DoCheck, Input, OnChanges, OnDestroy, OnInit, SimpleChanges,
} from '@angular/core';
import { LogService } from '../log.service';
import { StudentRecord } from '../student.model';

// Exercise 1 to 5: all eight lifecycle hooks in one component.
@Component({
  selector: 'app-student-view',
  templateUrl: './student-view.html',
})
export class StudentView
  implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy
{
  @Input({ required: true }) student!: StudentRecord;
  records: StudentRecord[] = [];
  private timer?: ReturnType<typeof setInterval>;
  seconds = 0;
  private doCheckCount = 0;

  constructor(private log: LogService) {
    this.log.log('constructor: the object is created (inputs are NOT set yet)');
  }

  // 1. runs first, and again every time an @Input value changes
  ngOnChanges(changes: SimpleChanges): void {
    for (const key of Object.keys(changes)) {
      const c = changes[key];
      const before = c.firstChange ? '(first value)' : (c.previousValue as StudentRecord).marks;
      this.log.log(`ngOnChanges: "${key}" changed. marks before: ${before}, now: ${(c.currentValue as StudentRecord).marks}`);
    }
  }

  // 2. runs ONCE after the first ngOnChanges: the right place to load data (Exercise 2)
  ngOnInit(): void {
    this.records = [
      { id: 1, name: 'Rajiya Patan', department: 'CSE', marks: 92 },
      { id: 2, name: 'Ravi Kumar', department: 'ECE', marks: 71 },
      { id: 3, name: 'Sneha Reddy', department: 'CSE', marks: 85 },
    ];
    this.log.log(`ngOnInit: loaded ${this.records.length} student records`);
    this.timer = setInterval(() => (this.seconds += 1), 1000);   // something that MUST be cleaned up
  }

  // 3. runs on every change-detection pass (very often), so we only log the first time
  ngDoCheck(): void {
    this.doCheckCount += 1;
    if (this.doCheckCount === 1) this.log.log('ngDoCheck: runs on EVERY change detection (only the first run is logged here)');
  }

  private contentInit = false;
  private contentChecked = 0;
  private viewChecked = 0;

  // 4. after the content passed in by the parent (<ng-content>) is ready
  ngAfterContentInit(): void {
    this.contentInit = true;
    this.log.log('ngAfterContentInit: projected content is ready');
  }
  ngAfterContentChecked(): void {
    this.contentChecked += 1;
    if (this.contentChecked === 1) this.log.log('ngAfterContentChecked: projected content was checked');
  }

  // 5. after this component's own template (and child views) is ready
  ngAfterViewInit(): void {
    this.log.log(`ngAfterViewInit: the view is ready (content hook ran: ${this.contentInit})`);
  }
  ngAfterViewChecked(): void {
    this.viewChecked += 1;
    if (this.viewChecked === 1) this.log.log('ngAfterViewChecked: the view was checked');
  }

  // 6. runs just before the component is removed: clean up here (Exercise 4)
  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
    this.log.log('ngOnDestroy: the timer was stopped and the component is removed');
  }
}
