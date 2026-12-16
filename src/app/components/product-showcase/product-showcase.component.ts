import { Component, output } from '@angular/core';
import { PRODUCTS, UPCOMING_PRODUCTS } from '../../data/hemswatt.data';
import { ProductPanelComponent } from '../product-panel/product-panel.component';

@Component({
  selector: 'app-product-showcase',
  standalone: true,
  imports: [ProductPanelComponent],
  template: `
    <section id="product" class="section">
      <div class="container">
        <span class="label">Products</span>

        @for (product of products; track product.slug) {
          <app-product-panel
            [product]="product"
            (requestProductEnquiry)="requestProductEnquiry.emit($event)"
          />
        }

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
  `,
  styles: `
    .label {
      display: block;
      margin-bottom: 0.45rem;
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--blue);
    }

    app-product-panel {
      display: block;

      & + app-product-panel {
        margin-top: 3.5rem;
        padding-top: 2.75rem;
        border-top: 1px solid var(--border);
      }
    }
  `,
})
export class ProductShowcaseComponent {
  readonly requestProductEnquiry = output<string>();

  readonly products = PRODUCTS;
  readonly upcomingProducts = UPCOMING_PRODUCTS;
}
