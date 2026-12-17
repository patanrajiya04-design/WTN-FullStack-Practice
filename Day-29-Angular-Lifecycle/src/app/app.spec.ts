import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { LogService } from './log.service';

describe('Day 29 lifecycle hooks', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<App>>;
  let el: HTMLElement;
  let log: LogService;
  const click = async (label: string) => {
    Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.includes(label))!.click();
    await fixture.whenStable();
    await Promise.resolve();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    log = TestBed.inject(LogService);
    await fixture.whenStable();
    await Promise.resolve();
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.restoreAllMocks());

  it('runs the hooks in the documented order on creation', () => {
    const names = log.lines().map((l) => l.replace(/^\d+\. /, '').split(':')[0]);
    expect(names).toEqual([
      'constructor', 'ngOnChanges', 'ngOnInit', 'ngDoCheck',
      'ngAfterContentInit', 'ngAfterContentChecked', 'ngAfterViewInit', 'ngAfterViewChecked',
    ]);
  });

  it('numbers the log lines 1, 2, 3 ... in order', () => {
    expect(log.lines().slice(0, 3).map((l) => l.split('.')[0])).toEqual(['1', '2', '3']);
  });

  it('ngOnInit loads the student records', () => {
    expect(el.textContent).toContain('Records loaded in ngOnInit: 3');
  });

  it('ngOnChanges reports the old and the new marks', async () => {
    await click('Change the input');
    expect(log.lines().some((l) => l.includes('marks before: 92, now: 93'))).toBe(true);
  });

  it('ngOnDestroy runs when the child is removed', async () => {
    await click('Destroy the child');
    expect(log.lines().some((l) => l.includes('ngOnDestroy'))).toBe(true);
    expect(el.querySelector('app-student-view')).toBeNull();
  });

  it('the log is also written to the console', () => {
    expect(console.log).toHaveBeenCalledWith(expect.stringContaining('ngOnInit: loaded 3 student records'));
  });
});
