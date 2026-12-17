import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Day 26 data binding', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<App>>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('interpolation shows values and calculations', () => {
    expect(el.textContent).toContain('Name: Rajiya Patan');
    expect(el.textContent).toContain('marks out of 200 = 184');
  });

  it('property binding disables the button and sets the image', () => {
    const edit = Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.includes('Edit marks'))!;
    expect(edit.disabled).toBe(true);
    expect(el.querySelector('img')?.getAttribute('alt')).toBe('Rajiya Patan');
  });

  it('event binding: the button changes the marks', async () => {
    const add = Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.includes('Add 1 mark'))!;
    add.click();
    await fixture.whenStable();
    expect(el.textContent).toContain('Marks: 93');
    expect(el.textContent).toContain('clicked 1 times');
  });

  it('two-way binding: typing in the box changes the property', async () => {
    const input = el.querySelector('#name') as HTMLInputElement;
    input.value = 'Ravi Kumar';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(el.textContent).toContain('The class property now says: Ravi Kumar');
  });

  it('shows the profile page with initials and skills', () => {
    const profile = el.querySelector('app-student-profile')!;
    expect(profile.textContent).toContain('RP');
    expect(profile.querySelectorAll('.badge').length).toBe(4);
  });
});
