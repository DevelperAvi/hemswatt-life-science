import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PackStandComponent } from '../../components/pack-stand/pack-stand.component';
import { PRODUCTS, Product, ProductImage } from '../../data/hemswatt.data';
import { NavigationService } from '../../services/navigation.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [RouterLink, PackStandComponent],
  template: `
    <article>
      <header class="intro" [class]="product().accent">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a routerLink="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{{ product().plainName }}</span>
          </nav>

          <div class="intro-grid">
            <div>
              <h1>{{ product().name }}</h1>
              <p class="composition">{{ product().compositionLine }}</p>
              <p>{{ product().intro }}</p>
              <button
                type="button"
                class="btn btn-primary"
                (click)="nav.enquireAbout(product().name)"
              >
                Enquire for {{ product().plainName }}
              </button>
            </div>
            <app-pack-stand [image]="product().packImage" [priority]="true" />
          </div>
        </div>
      </header>

      <div class="container">
        <dl class="facts">
          <div>
            <dt>Type</dt>
            <dd>{{ product().therapeuticClass }}</dd>
          </div>
          <div>
            <dt>Form and route</dt>
            <dd>{{ product().dosageForm }}, {{ product().administrationRoute.toLowerCase() }}</dd>
          </div>
          <div>
            <dt>Pack size</dt>
            <dd>{{ product().packSize }}</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>Prescription only (Rx)</dd>
          </div>
        </dl>

        <section class="split">
          <h2>Composition</h2>
          <div class="rows">
            @for (item of product().ingredients; track item.id) {
              <div class="ingredient">
                <h3>{{ item.name }}</h3>
                <strong>{{ item.strength }}</strong>
                <p>
                  <b>{{ item.roleClass }}.</b> {{ item.clinicalDetail }}
                </p>
              </div>
            }
          </div>
        </section>

        <section class="split">
          <div>
            <h2>Uses</h2>
            <p>A doctor may prescribe {{ product().plainName }} for:</p>
          </div>
          <ul class="uses">
            @for (item of product().indications; track item.title) {
              <li>
                <strong>{{ item.title }}</strong>
                {{ item.description }}
              </li>
            }
          </ul>
        </section>
      </div>

      <section class="safety">
        <div class="container split">
          <div>
            <h2>Safety information</h2>
            <p>{{ product().rxNote }}</p>
          </div>
          <div>
            <ul>
              @for (item of product().safety; track item) {
                <li>{{ item }}</li>
              }
            </ul>
            <p class="fine">
              This page is general information and does not replace medical advice or the product
              label.
            </p>
          </div>
        </div>
      </section>

      <div class="container">
        <section class="split">
          <h2>Posters</h2>
          <div class="posters">
            @for (item of posters(); track item.src) {
              <button
                type="button"
                [attr.aria-label]="'Enlarge poster: ' + item.alt"
                (click)="openPoster.set(item)"
              >
                <img [src]="item.src" [alt]="item.alt" loading="lazy" />
              </button>
            }
          </div>
        </section>

        <section class="split last">
          <h2>Other products</h2>
          <div class="others">
            @for (other of otherProducts(); track other.slug) {
              <a [routerLink]="['/products', other.slug]">
                <img
                  [src]="other.packImage.src"
                  alt=""
                  [attr.width]="other.packImage.width"
                  [attr.height]="other.packImage.height"
                  loading="lazy"
                />
                <span>
                  <strong>{{ other.name }}</strong>
                  {{ other.compositionLine }}
                </span>
              </a>
            }
          </div>
        </section>
      </div>
    </article>

    @if (openPoster(); as open) {
      <div
        class="lightbox"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="product().plainName + ' poster preview'"
        (click)="openPoster.set(null)"
      >
        <div class="lightbox-box" (click)="$event.stopPropagation()">
          <button
            type="button"
            class="lightbox-close"
            aria-label="Close preview"
            (click)="openPoster.set(null)"
          >
            ✕
          </button>
          <img [src]="open.src" [alt]="open.alt" />
        </div>
      </div>
    }
  `,
  host: { '(document:keydown.escape)': 'openPoster.set(null)' },
  styles: `
    .intro {
      position: relative;
      overflow: hidden;
      padding: 1.75rem 0 4rem;
    }

    .sky {
      background: linear-gradient(160deg, #f4faff, #c4e2f7 60%, #8cc3ea);
    }

    .gold {
      background: linear-gradient(160deg, #fffaf0, #fbe3b0 60%, #f3c873);
    }

    .intro .container {
      position: relative;
    }

    .crumbs {
      display: flex;
      gap: 0.5rem;
      color: var(--ink-muted);

      a:hover {
        text-decoration: underline;
      }
    }

    .intro-grid {
      display: grid;
      grid-template-columns: 0.82fr 1fr;
      gap: 3rem;
      align-items: center;
      min-height: 540px;

      p {
        margin-top: 1rem;
        max-width: 46ch;
        font-size: 1.08rem;
        color: #2c3b50;
      }

      .composition {
        margin-top: 1.25rem;
        font-size: 1.2rem;
        font-weight: 650;
        color: var(--navy);
      }

      .btn {
        margin-top: 2rem;
      }
    }

    h1 {
      font-size: clamp(2.6rem, 5.3vw, 4.5rem);
      font-weight: 750;
      line-height: 1.02;
      letter-spacing: -0.035em;
      text-wrap: balance;
    }

    h2 {
      font-size: clamp(1.8rem, 3vw, 2.4rem);
      letter-spacing: -0.035em;
    }

    .facts {
      display: grid;
      grid-template-columns: 1.5fr 1.2fr 1.1fr 1fr;
      gap: 2rem;
      margin: 0;
      padding: 2.25rem 0;
      border-bottom: 1px solid #cddceb;

      dt {
        color: var(--ink-muted);
      }

      dd {
        margin: 0.15rem 0 0;
        font-size: 1.08rem;
        font-weight: 650;
        color: var(--navy);
      }
    }

    .split {
      display: grid;
      grid-template-columns: 1fr 2.4fr;
      gap: 3rem;
      align-items: start;

      p {
        color: var(--ink-muted);
      }

      h2 + p {
        margin-top: 0.7rem;
      }
    }

    section.split {
      padding: 3.5rem 0 0;
    }

    section.last {
      padding-bottom: 4rem;
    }

    .ingredient {
      display: grid;
      grid-template-columns: 1.15fr 80px 2fr;
      gap: 1.5rem;
      padding: 1.4rem 0;
      border-top: 1px solid #cddceb;

      &:first-child {
        padding-top: 0;
        border-top: 0;
      }

      h3 {
        font-size: 1.3rem;
      }

      strong {
        font-size: 1.15rem;
        color: var(--blue);
      }

      b {
        color: var(--navy);
      }
    }

    .uses {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.75rem 3rem;
      margin: 0;
      padding: 0;
      list-style: none;
      color: var(--ink-muted);

      strong {
        display: block;
        font-size: 1.15rem;
        color: var(--navy);
      }
    }

    .safety {
      margin-top: 5.5rem;
      padding: 3.25rem 0;
      background: #05173b;
      color: #d5e2f0;

      h2 {
        color: #ffffff;
      }

      p {
        color: #ffd45e;
      }

      ul {
        margin: 0;
        padding: 0;
        list-style: none;
      }

      li {
        padding: 0.95rem 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.16);
        font-size: 1.05rem;

        &:first-child {
          padding-top: 0;
        }
      }

      .fine {
        margin-top: 1.25rem;
        font-size: 0.92rem;
        color: #b9cbe0;
      }
    }

    .posters {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
      gap: 1.5rem;
      align-items: start;

      button {
        padding: 0;
        overflow: hidden;
        border: 0;
        border-radius: 14px;
        background: transparent;
        box-shadow: 0 14px 36px rgba(6, 27, 73, 0.16);
        cursor: zoom-in;
      }

      img {
        width: 100%;
      }
    }

    .others a {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 2rem;
      align-items: center;
      color: var(--ink-muted);

      &:hover strong {
        text-decoration: underline;
      }

      strong {
        display: block;
        font-size: 1.4rem;
        letter-spacing: -0.02em;
        color: var(--navy);
      }
    }

    @media (max-width: 900px) {
      .intro {
        padding-bottom: 2.5rem;
      }

      .intro-grid,
      .split {
        grid-template-columns: 1fr;
        gap: 1.75rem;
      }

      .intro-grid {
        min-height: 0;
        margin-top: 1.75rem;
      }

      .facts {
        grid-template-columns: 1fr 1fr;
        gap: 1.25rem;
      }

      section.split {
        padding-top: 3.5rem;
      }

      .safety {
        margin-top: 3.5rem;
        padding: 2.75rem 0;
      }
    }

    @media (max-width: 600px) {
      .ingredient {
        grid-template-columns: 1fr auto;
        gap: 0.4rem 1rem;

        p {
          grid-column: 1 / -1;
        }
      }

      .uses {
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }

      .others a {
        grid-template-columns: 110px 1fr;
        gap: 1rem;
      }
    }
  `,
})
export class ProductPage {
  readonly product = input.required<Product>();

  readonly posters = computed(() => [this.product().image, ...this.product().morePosters]);
  readonly openPoster = signal<ProductImage | null>(null);

  readonly nav = inject(NavigationService);
  readonly otherProducts = computed(() => PRODUCTS.filter((p) => p !== this.product()));

  constructor() {
    const seo = inject(SeoService);
    this.nav.activeSection.set('product');
    effect(() => seo.setProduct(this.product()));
  }
}
