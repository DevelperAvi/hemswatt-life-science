import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the HemsWatt Life Science SPA', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display HemsWatt branding and Proprietor Hemant Singh Raja', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Healing Begins with HemsWatt');
    expect(compiled.textContent).toContain('HemsWatt Life Science');
    expect(compiled.textContent).toContain('Hemant Singh Raja');
    expect(compiled.textContent).toContain('Proprietorship');
    expect(compiled.textContent).not.toContain('Director');
  });

  it('should render CloxoDerm 4X Cream and upcoming blurred products', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('CloxoDerm™ 4X Cream');
    expect(compiled.textContent).toContain('Ciprofloxacin');
    expect(compiled.textContent).toContain('Metronidazole');
    expect(compiled.textContent).toContain('Terbinafine Hydrochloride');
    expect(compiled.textContent).toContain('Clobetasol Propionate');
    expect(compiled.textContent).toContain('Daad (Ringworm)');
    expect(compiled.textContent).toContain('Upcoming Products');
  });
});
