import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { StudentCard } from './student-card/student-card';
import { ChildComponent } from './child/child';

describe('Day 28 component communication', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<App>>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('@Input: the child shows the student given by the parent', () => {
    expect(el.querySelector('app-child')!.textContent).toContain('Child received: Rajiya Patan');
  });

  it('@Input: changing the parent data changes the child', async () => {
    Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.includes('Change the featured'))!.click();
    await fixture.whenStable();
    expect(el.querySelector('app-child')!.textContent).toContain('Child received: Ravi Kumar');
  });

  it('@Output: the child event reaches the parent', async () => {
    Array.from(el.querySelectorAll('app-child button')).find((b) => b.textContent?.includes('Send to parent'))!
      .dispatchEvent(new Event('click'));
    await fixture.whenStable();
    expect(el.querySelector('[data-testid="selected"]')!.textContent).toContain('Rajiya Patan');
    expect(el.querySelectorAll('[data-testid="log"] li').length).toBe(1);
  });

  it('the reusable card is used five times', () => {
    expect(el.querySelectorAll('app-student-card').length).toBe(5);
  });

  it('selecting a card highlights it and informs the parent', async () => {
    const cards = el.querySelectorAll('app-student-card');
    (cards[3].querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('[data-testid="selected"]')!.textContent).toContain('Aisha Khan');
    expect(cards[3].querySelector('article')!.classList.contains('picked')).toBe(true);
  });
});

describe('StudentCard and ChildComponent alone', () => {
  it('emit the student they were given', async () => {
    await TestBed.configureTestingModule({ imports: [StudentCard, ChildComponent] }).compileComponents();
    const f = TestBed.createComponent(ChildComponent);
    f.componentRef.setInput('student', { id: 9, name: 'Test', department: 'IT', marks: 50 });
    let got: unknown = null;
    f.componentInstance.selected.subscribe((s) => (got = s));
    f.componentInstance.select();
    expect(got).toEqual({ id: 9, name: 'Test', department: 'IT', marks: 50 });
  });
});
