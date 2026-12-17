import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';

describe('Day 32 forms', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<App>>;
  let http: HttpTestingController;
  let el: HTMLElement;

  const type = async (selector: string, value: string) => {
    const input = el.querySelector(selector) as HTMLInputElement | HTMLSelectElement;
    input.value = value;
    input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    fixture.detectChanges();
  };
  const submit = async (formSelector: string) => {
    (el.querySelector(formSelector) as HTMLFormElement).dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(App);
    http = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });
  afterEach(() => http.verify());

  it('template form: empty submit shows required messages and sends nothing', async () => {
    await submit('app-template-form form');
    const text = el.querySelector('app-template-form')!.textContent!;
    expect(text).toContain('Name is required');
    expect(text).toContain('Choose a department');
    expect(text).toContain('Email is required');
    http.expectNone('/api/students');
  });

  it('template form: short name and bad email show the specific messages', async () => {
    await type('#t-name', 'Ra');
    await type('#t-email', 'not-an-email');
    const text = el.querySelector('app-template-form')!.textContent!;
    expect(text).toContain('Name needs at least 3 letters');
    expect(text).toContain('Enter a valid email address');
  });

  it('template form: valid data is POSTed', async () => {
    await type('#t-name', 'Rajiya Patan');
    await type('#t-dept', 'CSE');
    await type('#t-email', 'rajiya@example.com');
    await submit('app-template-form form');
    const req = http.expectOne('/api/students');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ studentName: 'Rajiya Patan', department: 'CSE', email: 'rajiya@example.com' });
    req.flush({ studentId: 5, studentName: 'Rajiya Patan', department: 'CSE', email: 'rajiya@example.com' });
    await fixture.whenStable(); fixture.detectChanges();
    expect(el.querySelector('[data-testid="t-message"]')!.textContent).toContain('Saved Rajiya Patan with id 5');
  });

  it('reactive form: every validator reports its own message', async () => {
    await type('#r-name', 'ab');
    await type('#r-email', 'x@');
    await type('#r-phone', '12345');
    await type('#r-sem', '9');
    const text = el.querySelector('app-reactive-form')!.textContent!;
    expect(text).toContain('Name needs at least 3 letters (you typed 2)');
    expect(text).toContain('Enter a valid email address');
    expect(text).toContain('Phone must be 10 digits');
    expect(text).toContain('Semester cannot be more than 8');
    await type('#r-sem', '0');
    expect(el.querySelector('app-reactive-form')!.textContent).toContain('Semester cannot be less than 1');
  });

  it('reactive form: becomes valid and POSTs only the stored fields', async () => {
    await type('#r-name', 'Aisha Khan');
    await type('#r-email', 'aisha@example.com');
    await type('#r-phone', '9876543210');
    await type('#r-dept', 'IT');
    await type('#r-sem', '4');
    expect(el.querySelector('[data-testid="valid"]')!.textContent).toBe('true');
    await submit('app-reactive-form form');
    const req = http.expectOne('/api/students');
    expect(req.request.body).toEqual({ studentName: 'Aisha Khan', department: 'IT', email: 'aisha@example.com' });
    req.flush({ studentId: 6, studentName: 'Aisha Khan', department: 'IT', email: 'aisha@example.com' });
    await fixture.whenStable(); fixture.detectChanges();
    expect(el.querySelector('[data-testid="r-message"]')!.textContent).toContain('id 6');
  });

  it('reactive form: shows the server error message (duplicate email)', async () => {
    await type('#r-name', 'Aisha Khan');
    await type('#r-email', 'aisha@example.com');
    await type('#r-phone', '9876543210');
    await type('#r-dept', 'IT');
    await submit('app-reactive-form form');
    http.expectOne('/api/students').flush({ message: 'Email already registered' }, { status: 409, statusText: 'Conflict' });
    await fixture.whenStable(); fixture.detectChanges();
    expect(el.querySelector('[data-testid="r-error"]')!.textContent).toContain('Email already registered');
  });
});
