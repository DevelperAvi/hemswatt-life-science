import { Component, output } from '@angular/core';
import { COMPANY_PROFILE } from '../../data/hemswatt.data';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [BrandLogoComponent],
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="row">
          <app-brand-logo [iconSize]="36" theme="dark" />
          <nav aria-label="Footer navigation">
            <a href="#home" (click)="go($event, 'home')">Home</a>
            <a href="#product" (click)="go($event, 'product')">Products</a>
            <a href="#about" (click)="go($event, 'about')">About</a>
            <a href="#contact" (click)="go($event, 'contact')">Contact</a>
          </nav>
        </div>

        <div class="row details">
          <address>
            <a [href]="company.phoneHref">{{ company.phoneDisplay }}</a>
            <a [href]="company.emailHref">{{ company.email }}</a>
            <span>{{ company.address }}</span>
          </address>
          <p>© {{ company.copyrightYear }} All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .site-footer {
      padding: 1.75rem 0;
      background: #030e25;
      color: #b9cbe0;
      font-size: 0.98rem;
    }

    .row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem 2rem;
    }

    nav,
    address {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 2rem;
      font-style: normal;
    }

    a:hover {
      color: #ffffff;
      text-decoration: underline;
    }

    nav a {
      color: #ffffff;
    }

    .details {
      margin-top: 1.25rem;
      padding-top: 1.25rem;
      border-top: 1px solid rgba(255, 255, 255, 0.16);
    }

    /* Keeps the text clear of the floating WhatsApp button. */
    @media (max-width: 1380px) {
      .details {
        padding-right: 80px;
      }
    }

    @media (max-width: 560px) {
      nav {
        gap: 0.5rem 1.4rem;
      }

      address {
        flex-direction: column;
      }
    }
  `,
})
export class FooterComponent {
  readonly navigateSection = output<string>();
  readonly company = COMPANY_PROFILE;

  go(event: Event, sectionId: string): void {
    event.preventDefault();
    this.navigateSection.emit(sectionId);
  }
}
