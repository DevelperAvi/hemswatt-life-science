import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { COMPANY_PROFILE, Product, SITE_URL } from '../data/hemswatt.data';

interface PageSeo {
  title: string;
  description: string;
  path: string;
  image: { src: string; alt: string; width: number; height: number };
  jsonLd?: object;
}

/** Sets the search and social tags of each page. Runs at build time too, so they are in the HTML. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  setHome(): void {
    this.apply({
      title: 'HemsWatt Life Science | Pharma Company in Bhopal, India',
      description:
        'HemsWatt Life Science is a pharmaceutical company in Bhopal, India. Products include CloxoDerm 4X Cream and AciWatt SP Tablets (Rx). Trade enquiries welcome.',
      path: '/',
      image: {
        src: 'images/hemswatt-brand-card.jpg',
        alt: 'HemsWatt Life Science logo',
        width: 1024,
        height: 570,
      },
    });
  }

  setProduct(product: Product): void {
    const path = `/products/${product.slug}/`;
    const url = SITE_URL + path;
    this.apply({
      title: product.seoTitle,
      description: product.seoDescription,
      path,
      image: product.image,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Drug',
            '@id': `${url}#drug`,
            name: product.plainName,
            description: product.intro,
            url,
            image: `${SITE_URL}/${product.image.src}`,
            nonProprietaryName: product.ingredients.map((i) => i.name).join(' + '),
            activeIngredient: product.ingredients.map((i) =>
              i.strength ? `${i.name} ${i.strength}` : i.name,
            ),
            dosageForm: product.dosageForm,
            administrationRoute: product.administrationRoute,
            prescriptionStatus: 'https://schema.org/PrescriptionOnly',
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: COMPANY_PROFILE.brandName,
                item: `${SITE_URL}/`,
              },
              { '@type': 'ListItem', position: 2, name: product.plainName, item: url },
            ],
          },
        ],
      },
    });
  }

  private apply(page: PageSeo): void {
    const url = SITE_URL + page.path;
    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    const og: Record<string, string> = {
      'og:url': url,
      'og:title': page.title,
      'og:description': page.description,
      'og:image': `${SITE_URL}/${page.image.src}`,
      'og:image:width': `${page.image.width}`,
      'og:image:height': `${page.image.height}`,
      'og:image:alt': page.image.alt,
    };
    for (const [property, content] of Object.entries(og)) {
      this.meta.updateTag({ property, content });
    }

    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);

    this.document.getElementById('page-jsonld')?.remove();
    if (page.jsonLd) {
      const script = this.document.createElement('script');
      script.id = 'page-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(page.jsonLd).replace(/</g, '\\u003c');
      this.document.head.appendChild(script);
    }
  }
}
