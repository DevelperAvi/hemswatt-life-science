import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { PRODUCTS } from './data/hemswatt.data';

async function sendEnquiry(response: Response): Promise<{ page: HTMLElement; body: any }> {
  const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(response);
  const harness = await RouterTestingHarness.create('/');
  await harness.fixture.whenStable();
  const page = harness.fixture.nativeElement as HTMLElement;
  const fill = (name: string, value: string) => {
    const field = page.querySelector(`[formControlName="${name}"]`) as HTMLInputElement;
    field.value = value;
    field.dispatchEvent(new Event('input'));
  };
  fill('name', 'Test Visitor');
  fill('phone', '+91 9800000000');
  fill('email', 'visitor@example.com');
  fill('message', 'Please share product literature.');
  page.querySelector('form')!.dispatchEvent(new Event('submit'));
  await new Promise((resolve) => setTimeout(resolve));
  await harness.fixture.whenStable();
  const body = JSON.parse(fetchMock.mock.calls[0][1]!.body as string);
  fetchMock.mockRestore();
  return { page, body };
}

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

  it('should show the contact details and WhatsApp link on every page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('footer')?.textContent).toContain('+91 6232741110');
    expect(compiled.querySelector('app-whatsapp-button a')?.getAttribute('href')).toContain(
      'https://wa.me/916232741110',
    );
  });

  it('should display HemsWatt branding and Proprietor Hemant Singh Raja', async () => {
    const page = await open('/');

    expect(page.querySelector('h1')?.textContent).toContain('Healing Begins with HemsWatt');
    expect(document.title).toContain('HemsWatt Life Science');
    expect(page.textContent).toContain('Hemant Singh Raja');
    expect(page.textContent).toContain('Proprietorship');
    expect(page.textContent).not.toContain('Director');
  });

  it('should list every product and the upcoming products on the home page', async () => {
    const page = await open('/');

    for (const product of PRODUCTS) {
      expect(page.textContent).toContain(product.name);
      expect(page.querySelector(`a[href="/products/${product.slug}"]`)).toBeTruthy();
      for (const ingredient of product.ingredients) {
        expect(page.textContent).toContain(ingredient.name);
      }
    }
    expect(page.textContent).toContain('Daad (Ringworm)');
    expect(page.textContent).toContain('Upcoming Products');
  });

  it('should give every product a banner slide and wrap around', async () => {
    const harness = await RouterTestingHarness.create('/');
    const page = harness.fixture.nativeElement as HTMLElement;
    const next = page.querySelector<HTMLButtonElement>('[aria-label="Next slide"]')!;
    const active = () => page.querySelector('.slide.is-active')!.textContent;

    for (const product of PRODUCTS) {
      next.click();
      await harness.fixture.whenStable();
      expect(active()).toContain(product.name);
    }
    next.click();
    await harness.fixture.whenStable();
    expect(active()).toContain('Healing Begins with HemsWatt');
  });

  it('should send the enquiry form and confirm it', async () => {
    const { page, body } = await sendEnquiry(Response.json({ ok: true }));

    expect(body).toMatchObject({ name: 'Test Visitor', email: 'visitor@example.com', website: '' });
    expect(body.referenceId).toMatch(/^HLS-\d{6}$/);
    expect(page.textContent).toContain('Your enquiry has been sent');
  });

  it('should offer the email app when sending fails', async () => {
    const { page } = await sendEnquiry(Response.json({ ok: false }, { status: 502 }));

    expect(page.textContent).toContain('could not be sent');
    expect(page.textContent).not.toContain('has been sent');
    expect(page.querySelector('.send-error a')?.getAttribute('href')).toContain(
      'mailto:hemswatt@hemswatt.com?',
    );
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
