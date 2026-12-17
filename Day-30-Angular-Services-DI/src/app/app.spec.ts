import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Day 30 components using the service', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<App>>;
  let el: HTMLElement;
  const text = () => el.textContent ?? '';
  const click = async (label: string, index = 0) => {
    Array.from(el.querySelectorAll('button')).filter((b) => b.textContent?.includes(label))[index].click();
    await fixture.whenStable();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('the list component shows the service data', () => {
    expect(el.querySelectorAll('tbody tr').length).toBe(3);
    expect(el.querySelector('[data-testid="count"]')!.textContent).toBe('3');
  });

  it('deleting in the list updates the summary component too (shared service)', async () => {
    await click('Delete');
    expect(el.querySelectorAll('tbody tr').length).toBe(2);
    expect(el.querySelector('[data-testid="count"]')!.textContent).toBe('2');
    expect(text()).toContain('Deleted Rajiya Patan');
  });

  it('adding without a name shows the error from the service', async () => {
    await click('Add student');
    expect(el.querySelector('[data-testid="error"]')!.textContent).toContain('Name is required');
  });

  it('adding with a name creates a row', async () => {
    const input = el.querySelector('#n') as HTMLInputElement;
    input.value = 'Aisha Khan';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    await click('Add student');
    expect(el.querySelectorAll('tbody tr').length).toBe(4);
    expect(text()).toContain('Added Aisha Khan with id 4');
  });
});
