import { Injectable, signal } from '@angular/core';

// Exercise 5: every lifecycle hook writes to the browser console AND to this list, so the page can show it.
@Injectable({ providedIn: 'root' })
export class LogService {
  readonly lines = signal<string[]>([]);
  private counter = 0;

  log(message: string): void {
    const number = ++this.counter;                      // keep THIS call's number (the counter keeps growing)
    console.log(`[lifecycle ${number}] ${message}`);
    // queueMicrotask avoids changing the screen in the middle of Angular's own checking
    queueMicrotask(() => this.lines.update((l) => [...l, `${number}. ${message}`]));
  }
  clear(): void {
    this.counter = 0;
    this.lines.set([]);
  }
}
