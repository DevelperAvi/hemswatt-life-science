import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { PRODUCTS } from './data/hemswatt.data';

async function open(url: string): Promise<HTMLElement> {
  const harness = await RouterTestingHarness.create(url);
  await harness.fixture.whenStable();
  return harness.fixture.nativeElement as HTMLElement;
}

describe('App', () => {
  beforeEach(() => {
    document.head.insertAdjacentHTML('beforeend', '<link rel="canonical" href="" />');
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  afterEach(() => document.querySelector('link[rel="canonical"]')?.remove());

  it('should show the proprietor and link to every product page in the footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Hemant Singh Raja');
    for (const product of PRODUCTS) {
      expect(compiled.querySelector(`a[href="/products/${product.slug}"]`)).toBeTruthy();
    }
  });

  it('should display HemsWatt branding and Proprietor Hemant Singh Raja', async () => {
    const page = await open('/');

    expect(page.querySelector('h1')?.textContent).toContain('Healing Begins with HemsWatt');
    expect(page.textContent).toContain('HemsWatt Life Science');
    expect(page.textContent).toContain('Hemant Singh Raja');
    expect(page.textContent).toContain('Proprietorship');
    expect(page.textContent).not.toContain('Director');
  });

  it('should list every product and the upcoming products on the home page', async () => {
    const page = await open('/');

    for (const product of PRODUCTS) {
      expect(page.textContent).toContain(product.name);
      for (const ingredient of product.ingredients) {
        expect(page.textContent).toContain(ingredient.name);
      }
    }
    expect(page.textContent).toContain('Daad (Ringworm)');
    expect(page.textContent).toContain('Upcoming Products');
  });

  for (const product of PRODUCTS) {
    it(`should give ${product.plainName} its own page and search tags`, async () => {
      const page = await open(`/products/${product.slug}`);

      expect(page.querySelector('h1')?.textContent).toContain(product.name);
      expect(page.textContent).toContain(product.safety[0]);
      expect(document.title).toBe(product.seoTitle);
      expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
        `https://hemswatt.com/products/${product.slug}/`,
      );
      expect(document.getElementById('page-jsonld')?.textContent).toContain('PrescriptionOnly');
    });
  }
});
