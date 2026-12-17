import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';
import { routes } from './app.routes';

// No real backend is needed: HttpTestingController plays the server.
describe('Day 31 routing and REST', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<App>>;
  let http: HttpTestingController;
  let router: Router;
  let el: HTMLElement;

  const go = async (url: string) => {
    await router.navigateByUrl(url);
    await fixture.whenStable();
  };
  const settle = async () => { await fixture.whenStable(); fixture.detectChanges(); };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(App);
    http = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    el = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  it('the root address redirects to /home', async () => {
    await go('/');
    expect(router.url).toBe('/home');
    expect(el.querySelector('app-home h2')!.textContent).toBe('Home');
  });

  it('shows Loading, then the students returned by the API', async () => {
    await go('/students');
    expect(el.querySelector('[data-testid="loading"]')).not.toBeNull();
    http.expectOne('/api/students').flush([
      { studentId: 1, studentName: 'Rajiya Patan', department: 'CSE', email: 'rajiya@example.com' },
      { studentId: 2, studentName: 'Ravi Kumar', department: 'ECE', email: 'ravi@example.com' },
    ]);
    await settle();
    expect(el.querySelector('[data-testid="loading"]')).toBeNull();
    expect(el.querySelectorAll('tbody tr').length).toBe(2);
  });

  it('shows a friendly error when the backend is down (502)', async () => {
    await go('/students');
    http.expectOne('/api/students').flush(null, { status: 502, statusText: 'Bad Gateway' });
    await settle();
    expect(el.querySelector('[data-testid="error"]')!.textContent).toContain('Cannot reach the backend');
    expect(el.querySelector('table')).toBeNull();
  });

  it('dynamic route: /students/2 loads student 2', async () => {
    await go('/students/2');
    http.expectOne('/api/students/2').flush({ studentId: 2, studentName: 'Ravi Kumar', department: 'ECE', email: 'ravi@example.com' });
    await settle();
    expect(el.querySelector('[data-testid="detail"]')!.textContent).toContain('Ravi Kumar');
  });

  it('shows the server message, for example a 404', async () => {
    await go('/students/99');
    http.expectOne('/api/students/99').flush({ message: 'Student not found with id 99' }, { status: 404, statusText: 'Not Found' });
    await settle();
    expect(el.querySelector('[data-testid="error"]')!.textContent).toContain('Student not found with id 99');
  });

  it('add-student posts the form and returns to the list', async () => {
    await go('/add-student');
    const name = el.querySelector('#studentName') as HTMLInputElement;
    const email = el.querySelector('#email') as HTMLInputElement;
    name.value = 'Aisha Khan'; name.dispatchEvent(new Event('input'));
    email.value = 'aisha@example.com'; email.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    (el.querySelector('button') as HTMLButtonElement);
    Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.includes('Save student'))!.click();
    const req = http.expectOne('/api/students');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ studentName: 'Aisha Khan', department: 'CSE', email: 'aisha@example.com' });
    req.flush({ studentId: 4, studentName: 'Aisha Khan', department: 'CSE', email: 'aisha@example.com' });
    await fixture.whenStable();
    expect(router.url).toBe('/students');
    http.expectOne('/api/students').flush([]);
  });

  it('shows a duplicate-email error from the server on the add page', async () => {
    await go('/add-student');
    Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.includes('Save student'))!.click();
    http.expectOne('/api/students').flush({ message: 'Email already registered' }, { status: 409, statusText: 'Conflict' });
    await settle();
    expect(el.querySelector('[data-testid="error"]')!.textContent).toContain('Email already registered');
  });
});
