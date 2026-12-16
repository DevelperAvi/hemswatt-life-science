import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY_PROFILE, PRODUCTS, Product } from '../../data/hemswatt.data';
import { NavigationService } from '../../services/navigation.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="product-page">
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
            <p class="intro">{{ product().intro }}</p>

            <dl class="facts">
              <div>
                <dt>Type</dt>
                <dd>{{ product().therapeuticClass }}</dd>
              </div>
              <div>
                <dt>Form</dt>
                <dd>{{ product().dosageForm }}</dd>
              </div>
              <div>
                <dt>Route</dt>
                <dd>{{ product().administrationRoute }}</dd>
              </div>
              <div>
                <dt>Pack size</dt>
                <dd>{{ product().packSize }}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>Prescription only (Rx)</dd>
              </div>
              <div>
                <dt>Company</dt>
                <dd>{{ company.brandName }}, Bhopal</dd>
              </div>
            </dl>

            <button
              type="button"
              class="btn btn-primary"
              (click)="nav.enquireAbout(product().name)"
            >
              Enquire for {{ product().plainName }}
            </button>
          </div>

          <img
            class="poster"
            [src]="product().image.src"
            [alt]="product().image.alt"
            [attr.width]="product().image.width"
            [attr.height]="product().image.height"
            fetchpriority="high"
          />
        </div>

        <section>
          <h2>Composition of {{ product().plainName }}</h2>
          <div class="cards">
            @for (item of product().ingredients; track item.id) {
              <div class="card">
                <h3>{{ item.name }} {{ item.strength }}</h3>
                <span class="role">{{ item.roleClass }}</span>
                <p>{{ item.clinicalDetail }}</p>
              </div>
            }
          </div>
        </section>

        <section>
          <h2>Uses of {{ product().plainName }}</h2>
          <p>A doctor may prescribe it for:</p>
          <ul>
            @for (item of product().indications; track item.title) {
              <li>
                <strong>{{ item.title }}:</strong> {{ item.description }}
              </li>
            }
          </ul>
        </section>

        <section class="safety">
          <h2>Safety information</h2>
          <p>
            <strong>{{ product().rxNote }}</strong>
          </p>
          <ul>
            @for (item of product().safety; track item) {
              <li>{{ item }}</li>
            }
          </ul>
          <p class="fine">
            This page is general information and does not replace medical advice or the product
            label.
          </p>
        </section>

        <section>
          <h2>Other HemsWatt products</h2>
          <ul>
            @for (other of otherProducts(); track other.slug) {
              <li>
                <a [routerLink]="['/products', other.slug]">{{ other.name }}</a>
                – {{ other.compositionLine }}
              </li>
            }
          </ul>
        </section>
      </div>
    </article>
  `,
  styles: `
    .product-page {
      padding: 2rem 0 4rem;
    }

    .crumbs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
      font-size: 0.86rem;
      color: var(--ink-subtle);
    }

    a {
      color: var(--blue);

      &:hover {
        text-decoration: underline;
      }
    }

    .intro-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 2.5rem;
      align-items: start;
    }

    h1 {
      font-size: clamp(1.9rem, 3.6vw, 2.7rem);
    }

    .composition {
      margin-top: 0.6rem;
      font-weight: 600;
      color: var(--navy);
    }

    .intro {
      margin-top: 0.9rem;
      color: var(--ink-muted);
    }

    .facts {
      margin: 1.5rem 0;

      div {
        display: grid;
        grid-template-columns: 120px 1fr;
        gap: 0.75rem;
        padding: 0.55rem 0;
        border-bottom: 1px solid var(--border);
        font-size: 0.92rem;
      }

      dt {
        color: var(--ink-subtle);
        font-weight: 600;
      }

      dd {
        margin: 0;
        font-weight: 600;
      }
    }

    .poster {
      width: 100%;
      border: 1px solid var(--border);
      border-radius: 12px;
    }

    section {
      margin-top: 2.75rem;

      h2 {
        font-size: 1.45rem;
        margin-bottom: 0.9rem;
      }

      ul {
        margin: 0.6rem 0 0;
        padding-left: 1.15rem;
        display: grid;
        gap: 0.45rem;
        color: var(--ink-muted);
      }

      li strong {
        color: var(--ink);
      }
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
    }

    .card {
      padding: 1.1rem 1.2rem;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface-alt);

      h3 {
        font-size: 1.02rem;
      }

      p {
        margin-top: 0.4rem;
        font-size: 0.9rem;
        color: var(--ink-muted);
      }
    }

    .role {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--blue);
    }

    .safety {
      padding: 1.5rem;
      border: 1px solid var(--border);
      border-left: 3px solid var(--blue);
      border-radius: 12px;
      background: var(--surface-alt);
    }

    .fine {
      margin-top: 1rem;
      font-size: 0.84rem;
      color: var(--ink-subtle);
    }

    @media (max-width: 860px) {
      .intro-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProductPage {
  readonly product = input.required<Product>();

  readonly nav = inject(NavigationService);
  readonly company = COMPANY_PROFILE;
  readonly otherProducts = computed(() => PRODUCTS.filter((p) => p !== this.product()));

  constructor() {
    const seo = inject(SeoService);
    this.nav.activeSection.set('product');
    effect(() => seo.setProduct(this.product()));
  }
}
