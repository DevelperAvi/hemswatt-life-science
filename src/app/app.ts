import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { WhatsappButtonComponent } from './components/whatsapp-button/whatsapp-button.component';
import { NavigationService } from './services/navigation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, RouterOutlet, FooterComponent, WhatsappButtonComponent],
  template: `
    <app-navbar [activeSection]="nav.activeSection()" (navigateSection)="nav.goToSection($event)" />

    <main>
      <router-outlet />
    </main>

    <app-footer (navigateSection)="nav.goToSection($event)" />
    <app-whatsapp-button />
  `,
})
export class App {
  readonly nav = inject(NavigationService);

  constructor() {
    // Keep section headings clear of the sticky header (same as scroll-padding-top in styles.scss).
    inject(ViewportScroller).setOffset([0, 84]);
  }
}
