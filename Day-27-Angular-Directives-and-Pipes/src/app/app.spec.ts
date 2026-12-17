import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Day 27 directives and pipes', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<App>>;
  let el: HTMLElement;
  const click = async (label: string) => {
    Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.includes(label))!.click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('@for lists five students and @if hides the list', async () => {
    expect(el.querySelectorAll('[data-testid="cf-list"] li').length).toBe(5);
    await click('Hide the list');
    expect(el.querySelector('[data-testid="cf-list"]')).toBeNull();
    expect(el.textContent).toContain('The list is hidden.');
  });

  it('@switch shows a different badge for each grade', async () => {
    expect(el.textContent).toContain('Excellent');
    await click('Next grade');
    expect(el.textContent).toContain('Good');
  });

  it('traditional *ngFor and *ngIf still work', async () => {
    expect(el.querySelectorAll('[data-testid="old-list"] li').length).toBe(5);
    await click('Toggle (*ngIf)');
    expect(el.querySelector('[data-testid="old-list"]')).toBeNull();
  });

  it('ngClass marks the failed student', () => {
    const items = Array.from(el.querySelectorAll('app-attribute-directives li'));
    expect(items[4].classList.contains('fail')).toBe(true);
    expect(items[0].classList.contains('pass')).toBe(true);
  });

  it('pipes format text, dates, money and numbers', () => {
    const table = el.querySelector('app-pipes-demo table')!;
    expect(table.textContent).toContain('RAJIYA PATAN');
    expect(table.textContent).toContain('cse');
    expect(table.textContent).toContain('15 Jun 2023');
    expect(table.textContent).toContain('85,000.00');
    expect(el.querySelector('[data-testid="avg"]')!.textContent).toBe('70.00');
  });

  it('the department filter shows only matching students', async () => {
    const select = el.querySelector('#dept') as HTMLSelectElement;
    select.value = 'CSE';
    select.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(el.querySelector('app-student-list')!.textContent).toContain('2 of 5 students');
  });
});
