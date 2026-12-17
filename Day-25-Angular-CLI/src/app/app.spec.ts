import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { Student } from './student/student';

describe('Day 25 application shell', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('shows the header and footer components', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header h1')?.textContent).toContain('Student Management System');
    expect(el.querySelector('app-footer')?.textContent).toContain('Wipro TalentNext');
  });

  it('shows the Home component at the root address', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');   // open the address, like typing it in the browser
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('app-home h2')?.textContent).toBe('Home');
  });
});

describe('Student component', () => {
  it('lists five students', async () => {
    await TestBed.configureTestingModule({ imports: [Student] }).compileComponents();
    const fixture = TestBed.createComponent(Student);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('article').length).toBe(5);
  });
});
