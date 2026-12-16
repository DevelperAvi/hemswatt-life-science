import { Component, computed, output, signal } from '@angular/core';
import { CLOXODERM_4X, UPCOMING_PRODUCTS } from '../../data/hemswatt.data';

@Component({
  selector: 'app-product-showcase',
  standalone: true,
  template: `
    <section id="product" class="section">
      <div class="container">
        <div class="section-title">
          <span class="label">Products</span>
          <h2>{{ product.name }} ({{ product.packSize }} • Rx)</h2>
          <p>{{ product.compositionLine }}</p>
        </div>

        <div class="product-grid">
          <div class="product-info">
            <h3>Active Ingredients</h3>
            <div class="ing-list" role="tablist" aria-label="Active ingredients">
              @for (item of product.ingredients; track item.id) {
                <button
                  type="button"
                  role="tab"
                  class="ing-row"
                  [class.is-active]="selectedId() === item.id"
                  [attr.aria-selected]="selectedId() === item.id"
                  (click)="selectedId.set(item.id)"
                >
                  <strong>{{ item.name }}</strong>
                  <span>{{ item.hindiSummary }}</span>
                </button>
              }
            </div>

            @if (selectedIngredient(); as active) {
              <div class="ing-note" role="tabpanel">
                <span class="ing-class">{{ active.roleClass }}</span>
                <p>{{ active.clinicalDetail }}</p>
              </div>
            }

            <h3 class="sub-heading">Indications</h3>
            <ul class="ind-list">
              @for (ind of product.indications; track ind.id) {
                <li>
                  <strong>{{ ind.hindiTitle }}:</strong> {{ ind.description }}
                </li>
              }
            </ul>

            <p class="rx-note">
              <strong>Rx Note:</strong> External use only. Use as directed by a physician.
            </p>

            <button
              type="button"
              class="btn btn-primary"
              (click)="requestProductEnquiry.emit(product.name)"
            >
              Enquire for Product
            </button>
          </div>

          <div class="poster-wrap">
            <button
              type="button"
              class="poster-btn"
              (click)="lightboxOpen.set(true)"
              aria-label="Enlarge CloxoDerm 4X Cream campaign poster"
            >
              <img
                src="images/cloxoderm-4x-campaign.jpg"
                alt="CloxoDerm 4X Cream 15 g tube and carton by HemsWatt Life Science"
                width="896"
                height="1200"
                loading="lazy"
              />
            </button>
            <span class="poster-caption">Click poster to enlarge</span>
          </div>
        </div>

        <div class="upcoming-wrap" aria-label="Upcoming products">
          <h3>Upcoming Products</h3>
          <p>More formulations are currently under development and will be listed upon launch.</p>

          <div class="upcoming-grid">
            @for (slot of upcomingProducts; track slot.id) {
              <div class="upcoming-card" aria-disabled="true">
                <div class="upcoming-blur" aria-hidden="true">
                  <strong>{{ slot.division }}</strong>
                  <div class="blur-line"></div>
                  <div class="blur-line short"></div>
                </div>
                <div class="upcoming-overlay">
                  <span class="soon-tag">Coming Soon</span>
                  <strong>{{ slot.division }}</strong>
                  <span>{{ slot.dosageForm }}</span>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    @if (lightboxOpen()) {
      <div
        class="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="CloxoDerm 4X Cream Poster Preview"
        (click)="lightboxOpen.set(false)"
      >
        <div class="lightbox-box" (click)="$event.stopPropagation()">
          <button
            type="button"
            class="lightbox-close"
            aria-label="Close preview"
            (click)="lightboxOpen.set(false)"
          >
            ✕
          </button>
          <img
            src="images/cloxoderm-4x-campaign.jpg"
            alt="CloxoDerm 4X Cream full campaign poster"
          />
        </div>
      </div>
    }
  `,
  styles: `
    .product-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 2.5rem;
      align-items: start;
    }

    .product-info h3 {
      font-size: 1.05rem;
      margin-bottom: 0.75rem;
    }

    .ing-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.6rem;
    }

    .ing-row {
      text-align: left;
      padding: 0.75rem 0.9rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface-alt);

      strong {
        display: block;
        font-size: 0.9rem;
        color: var(--navy);
      }

      span {
        display: block;
        font-size: 0.78rem;
        color: var(--ink-muted);
      }

      &.is-active {
        background: #ffffff;
        border-color: var(--blue);
      }
    }

    .ing-note {
      margin-top: 0.85rem;
      padding: 0.9rem 1rem;
      border-radius: 8px;
      background: var(--surface-alt);
      border-left: 3px solid var(--blue);

      p {
        margin-top: 0.25rem;
        font-size: 0.88rem;
        color: var(--ink-muted);
      }
    }

    .ing-class {
      font-size: 0.74rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--blue);
    }

    .sub-heading {
      margin-top: 1.6rem;
    }

    .ind-list {
      margin: 0 0 1.25rem;
      padding-left: 1.15rem;
      color: var(--ink-muted);
      font-size: 0.92rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;

      strong {
        color: var(--ink);
      }
    }

    .rx-note {
      margin-bottom: 1.25rem;
      font-size: 0.84rem;
      color: var(--ink-subtle);
    }

    .poster-btn {
      width: 100%;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
      background: #ffffff;
    }

    .poster-caption {
      display: block;
      margin-top: 0.5rem;
      text-align: center;
      font-size: 0.78rem;
      color: var(--ink-subtle);
    }

    @media (max-width: 900px) {
      .product-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 560px) {
      .ing-list {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProductShowcaseComponent {
  readonly requestProductEnquiry = output<string>();

  readonly product = CLOXODERM_4X;
  readonly upcomingProducts = UPCOMING_PRODUCTS;
  readonly selectedId = signal<string>(CLOXODERM_4X.ingredients[0].id);
  readonly lightboxOpen = signal(false);

  readonly selectedIngredient = computed(() =>
    this.product.ingredients.find((item) => item.id === this.selectedId())
  );
}
