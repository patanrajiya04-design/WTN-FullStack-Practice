import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';
import { routes } from './app.routes';

const DATA = [
  { studentId: 1, studentName: 'Rajiya Patan', department: 'CSE', email: 'rajiya@example.com' },
  { studentId: 2, studentName: 'Ravi Kumar', department: 'ECE', email: 'ravi@example.com' },
  { studentId: 3, studentName: 'Sneha Reddy', department: 'CSE', email: 'sneha@example.com' },
  { studentId: 4, studentName: 'Aisha Khan', department: 'IT', email: 'aisha@example.com' },
  { studentId: 5, studentName: 'Kiran Rao', department: 'MECH', email: 'kiran@example.com' },
  { studentId: 6, studentName: 'Meena Iyer', department: 'IT', email: 'meena@example.com' },
  { studentId: 7, studentName: 'Arjun Das', department: 'CSE', email: 'arjun@example.com' },
];

describe('Day 33 Material mini project', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<App>>;
  let http: HttpTestingController;
  let router: Router;
  let el: HTMLElement;
  const settle = async () => { await fixture.whenStable(); fixture.detectChanges(); await fixture.whenStable(); fixture.detectChanges(); };
  // a Material dialog finishes closing after its animation, so wait a moment (real time) before expecting the request
  const dialogClosed = async () => { await new Promise((r) => setTimeout(r, 400)); await settle(); };
  const rows = () => el.querySelectorAll('tr.mat-mdc-row, tr[mat-row]');
  const findButton = (root: ParentNode, label: string) =>
    Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes(label)) as HTMLButtonElement;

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
    http.expectOne('/api/students').flush(DATA);          // the app loads the list once at start
  });
  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((o) => (o.innerHTML = ''));
    http.verify();
  });

  it('toolbar and sidenav are shown', async () => {
    await settle();
    expect(el.querySelector('mat-toolbar')!.textContent).toContain('Student Management System');
    expect(el.querySelector('mat-sidenav')!.textContent).toContain('Students');
  });

  it('dashboard shows the total and the departments', async () => {
    await router.navigateByUrl('/dashboard');
    await settle();
    expect(el.querySelector('[data-testid="total"]')!.textContent).toBe('7');
    expect(el.querySelector('[data-testid="depts"]')!.textContent).toBe('4');
    expect(el.querySelector('app-dashboard')!.textContent).toContain('CSE');
  });

  it('table shows the first page of 5 rows (MatPaginator)', async () => {
    await router.navigateByUrl('/students');
    await settle();
    expect(rows().length).toBe(5);
    expect(el.querySelector('mat-paginator')!.textContent).toContain('1 – 5 of 7');
  });

  it('search filters the rows (MatInput)', async () => {
    await router.navigateByUrl('/students');
    await settle();
    const input = el.querySelector('input[matInput]') as HTMLInputElement;
    input.value = 'cse';
    input.dispatchEvent(new Event('input'));
    await settle();
    expect(rows().length).toBe(3);
  });

  it('clicking the Name header sorts the rows (MatSort)', async () => {
    await router.navigateByUrl('/students');
    await settle();
    (Array.from(el.querySelectorAll('th')).find((t) => t.textContent?.includes('Name')) as HTMLElement).click();
    await settle();
    expect(rows()[0].textContent).toContain('Aisha Khan');
  });

  it('the dialog adds a student (POST) and reloads the list', async () => {
    await router.navigateByUrl('/students');
    await settle();
    findButton(el, 'Add student').click();
    await settle();
    const overlay = document.querySelector('.cdk-overlay-container')!;
    expect(overlay.textContent).toContain('Add student');
    // empty form: Save must not send anything
    findButton(overlay, 'Save').click();
    await settle();
    http.expectNone('/api/students');
    expect(overlay.textContent).toContain('Name is required');
    const name = overlay.querySelector('input[formControlName="studentName"]') as HTMLInputElement;
    const email = overlay.querySelector('input[formControlName="email"]') as HTMLInputElement;
    name.value = 'Test Student'; name.dispatchEvent(new Event('input'));
    email.value = 'test@example.com'; email.dispatchEvent(new Event('input'));
    // mat-select opens its options in a separate overlay panel: click it, then click the option
    (overlay.querySelector('mat-select') as HTMLElement).click();
    await settle();
    const option = Array.from(document.querySelectorAll('mat-option')).find((o) => o.textContent?.includes('IT')) as HTMLElement;
    option.click();
    await settle();
    findButton(overlay, 'Save').click();
    await dialogClosed();
    const post = http.expectOne('/api/students');
    expect(post.request.method).toBe('POST');
    expect(post.request.body).toEqual({ studentName: 'Test Student', department: 'IT', email: 'test@example.com' });
    post.flush({ studentId: 8, studentName: 'Test Student', department: 'IT', email: 'test@example.com' });
    http.expectOne('/api/students').flush([...DATA, { studentId: 8, studentName: 'Test Student', department: 'IT', email: 'test@example.com' }]);
    await settle();
    expect(el.querySelector('[data-testid="message"]')!.textContent).toContain('Added Test Student (id 8)');
  });

  it('the Edit button opens the dialog filled in and sends PUT', async () => {
    await router.navigateByUrl('/students');
    await settle();
    findButton(rows()[1] as HTMLElement, 'Edit').click();
    await settle();
    const overlay = document.querySelector('.cdk-overlay-container')!;
    expect(overlay.textContent).toContain('Edit student');
    const name = overlay.querySelector('input[formControlName="studentName"]') as HTMLInputElement;
    expect(name.value).toBe('Ravi Kumar');
    name.value = 'Ravi K Kumar'; name.dispatchEvent(new Event('input'));
    findButton(overlay, 'Save').click();
    await dialogClosed();
    const put = http.expectOne('/api/students/2');
    expect(put.request.method).toBe('PUT');
    expect(put.request.body.studentName).toBe('Ravi K Kumar');
    put.flush({ studentId: 2, studentName: 'Ravi K Kumar', department: 'ECE', email: 'ravi@example.com' });
    http.expectOne('/api/students').flush(DATA);
    await settle();
    expect(el.querySelector('[data-testid="message"]')!.textContent).toContain('Updated Ravi K Kumar');
  });

  it('delete sends DELETE and reloads', async () => {
    await router.navigateByUrl('/students');
    await settle();
    findButton(rows()[0] as HTMLElement, 'Delete').click();
    const del = http.expectOne('/api/students/1');
    expect(del.request.method).toBe('DELETE');
    del.flush(null);
    http.expectOne('/api/students').flush(DATA.slice(1));
    await settle();
    expect(el.querySelector('[data-testid="message"]')!.textContent).toContain('Deleted Rajiya Patan');
  });

  it('shows an error when the backend is down', async () => {
    await router.navigateByUrl('/students');
    await settle();
    findButton(rows()[0] as HTMLElement, 'Delete').click();
    http.expectOne('/api/students/1').flush(null, { status: 502, statusText: 'Bad Gateway' });
    await settle();
    expect(el.querySelector('[data-testid="error"]')!.textContent).toContain('Cannot reach the backend');
  });
});
