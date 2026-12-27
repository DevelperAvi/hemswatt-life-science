import { Component, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS, UPCOMING_PRODUCTS } from '../../data/hemswatt.data';
import { PackStandComponent } from '../pack-stand/pack-stand.component';

@Component({
  selector: 'app-product-showcase',
  standalone: true,
  imports: [RouterLink, PackStandComponent],
  template: `
    <section id="product" class="section">
      <div class="container">
        <div class="section-title">
          <h2>Our products</h2>
          <p>Prescription medicines, each with its full composition, uses and safety information.</p>
        </div>

        @for (product of products; track product.slug) {
          <article class="product">
            <a
              class="stage rise"
              [class]="product.accent"
              [routerLink]="['/products', product.slug]"
              [attr.aria-label]="'View ' + product.plainName"
            >
              <app-pack-stand [image]="product.packImage" />
            </a>

            <div class="body">
              <h3>
                <a [routerLink]="['/products', product.slug]">{{ product.name }}</a>
              </h3>
              <p class="category">{{ product.category }}, prescription only (Rx)</p>

              <dl class="composition">
                @for (item of product.ingredients; track item.id) {
                  <div>
                    <dt>{{ item.name }} {{ item.strength }}</dt>
                    <dd>{{ item.roleClass }}</dd>
                  </div>
                }
              </dl>

              <p class="uses">
                <strong>Prescribed for</strong>
                @for (use of product.indications; track use.title; let last = $last) {
                  {{ use.title }}{{ last ? '.' : ',' }}
                }
              </p>
              <p class="uses">
                <strong>Pack</strong> {{ product.packSize }}.
              </p>

              <div class="actions">
                <a class="btn btn-primary" [routerLink]="['/products', product.slug]">
                  View Details
                </a>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-label]="'Enquire about ' + product.plainName"
                  (click)="requestProductEnquiry.emit(product.name)"
                >
                  Enquire
                </button>
              </div>
            </div>
          </article>
        }

        <div class="upcoming">
          <h3>Upcoming Products</h3>
          <ul>
            @for (slot of upcomingProducts; track slot.id) {
              <li>
                <strong>{{ slot.division }}</strong>
                <span>{{ slot.dosageForm }}</span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .product {
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 4rem;
      align-items: center;

      & + .product {
        margin-top: 4rem;
      }

      &:nth-of-type(even) {
        grid-template-columns: 1fr 1.3fr;

        .stage {
          order: 2;
        }
      }
    }

    .stage {
      display: grid;
      place-items: center;
      min-height: 560px;
      padding: 2.5rem 3rem;
      overflow: hidden;
      border-radius: 28px;

      app-pack-stand {
        transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      &:hover app-pack-stand {
        transform: scale(1.035);
      }
    }

    .sky {
      background: linear-gradient(160deg, #f4faff, #c4e2f7 60%, #8cc3ea);
    }

    .gold {
      background: linear-gradient(160deg, #fffaf0, #fbe3b0 60%, #f3c873);
    }

    .body h3 a {
      transition: color 0.2s ease;

      &:hover {
        color: var(--blue);
      }
    }

    h3 {
      font-size: clamp(2rem, 3.4vw, 2.7rem);
      letter-spacing: -0.03em;
    }

    .category {
      margin-top: 0.35rem;
      font-weight: 600;
      color: var(--blue);
    }

    .composition {
      margin: 1.6rem 0;

      div {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 1rem;
        padding: 0.65rem 0;
        border-top: 1px solid #cddceb;
      }

      dt {
        font-weight: 650;
        color: var(--navy);
      }

      dd {
        margin: 0;
        font-size: 0.92rem;
        text-align: right;
        color: var(--ink-muted);
      }
    }

    .uses {
      margin-top: 0.5rem;
      color: var(--ink-muted);

      strong {
        color: var(--navy);
      }
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 1.9rem;
    }

    .upcoming {
      display: grid;
      grid-template-columns: 1fr 3fr;
      gap: 2rem;
      margin-top: 4rem;
      padding-top: 2rem;
      border-top: 1px solid #cddceb;

      h3 {
        font-size: 1.35rem;
      }

      ul {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      strong,
      span {
        display: block;
      }

      strong {
        color: var(--navy);
      }

      span {
        color: var(--ink-muted);
      }
    }

    @media (max-width: 900px) {
      .product,
      .product:nth-of-type(even),
      .upcoming,
      .upcoming ul {
        grid-template-columns: 1fr;
      }

      .product:nth-of-type(even) .stage {
        order: 0;
      }

      .product {
        gap: 1.75rem;
      }

      .stage {
        min-height: 380px;
      }

      .upcoming {
        gap: 1rem;
      }
    }

    @media (max-width: 560px) {
      .stage {
        min-height: 300px;
        padding: 1.75rem 1.25rem;
        border-radius: 20px;
      }

      .actions .btn {
        flex: 1;
      }

      .composition div {
        display: block;
      }

      .composition dd {
        text-align: left;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .stage app-pack-stand {
        transition: none;
      }
    }
  `,
})
export class ProductShowcaseComponent {
  readonly requestProductEnquiry = output<string>();

  readonly products = PRODUCTS;
  readonly upcomingProducts = UPCOMING_PRODUCTS;
}
