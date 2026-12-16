import { Component, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY_PROFILE, PRODUCTS } from '../../data/hemswatt.data';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [BrandLogoComponent, RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container footer-top">
        <app-brand-logo [iconSize]="38" theme="dark" [showTagline]="true" />

        <nav class="footer-links" aria-label="Footer navigation">
          <a href="#home" (click)="go($event, 'home')">Home</a>
          <a href="#product" (click)="go($event, 'product')">Products</a>
          <a href="#segments" (click)="go($event, 'segments')">Divisions</a>
          <a href="#about" (click)="go($event, 'about')">About</a>
          <a href="#contact" (click)="go($event, 'contact')">Contact</a>
          @for (product of products; track product.slug) {
            <a [routerLink]="['/products', product.slug]">{{ product.plainName }}</a>
          }
        </nav>
      </div>

      <div class="container footer-bottom">
        <p>
          Medical Notice: CloxoDerm™ 4X Cream and AciWatt SP Tablets are prescription (Rx)
          medicines, to be used only under the guidance of a registered medical practitioner.
        </p>
        <p>
          © {{ company.establishment }} {{ company.brandName }} • {{ company.businessType }} •
          Proprietor: {{ company.proprietor }}
        </p>
      </div>
    </footer>
  `,
  styles: `
    .site-footer {
      background: var(--navy-deep);
      color: rgba(255, 255, 255, 0.85);
      padding: 2.75rem 0 2rem;
    }

    .footer-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.5rem;
      padding-bottom: 1.75rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 1.35rem;
      font-size: 0.9rem;

      a {
        color: rgba(226, 232, 240, 0.82);

        &:hover {
          color: #ffffff;
        }
      }
    }

    .footer-bottom {
      padding-top: 1.35rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      font-size: 0.8rem;
      color: rgba(148, 163, 184, 0.85);
    }
  `,
})
export class FooterComponent {
  readonly navigateSection = output<string>();
  readonly company = COMPANY_PROFILE;
  readonly products = PRODUCTS;

  go(event: Event, sectionId: string): void {
    event.preventDefault();
    this.navigateSection.emit(sectionId);
  }
}
