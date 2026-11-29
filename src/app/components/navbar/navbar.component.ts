import { Component, input, output, signal } from '@angular/core';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

export interface NavItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [BrandLogoComponent],
  template: `
    <header class="site-header">
      <div class="container nav-inner">
        <a
          href="#home"
          (click)="onNavClick($event, 'home')"
          aria-label="HemsWatt Life Science Home"
        >
          <app-brand-logo [iconSize]="36" [compact]="true" />
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          @for (item of navItems; track item.id) {
            <a
              [href]="'#' + item.id"
              class="nav-link"
              [class.is-active]="activeSection() === item.id"
              (click)="onNavClick($event, item.id)"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="nav-right">
          <a href="#contact" class="btn btn-primary nav-btn" (click)="onNavClick($event, 'contact')">
            Contact Us
          </a>

          <button
            type="button"
            class="menu-toggle"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="Toggle navigation menu"
            (click)="mobileOpen.set(!mobileOpen())"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      @if (mobileOpen()) {
        <div class="mobile-drawer">
          <div class="container mobile-drawer-inner">
            @for (item of navItems; track item.id) {
              <a
                [href]="'#' + item.id"
                class="mobile-link"
                (click)="onNavClick($event, item.id)"
              >
                {{ item.label }}
              </a>
            }
          </div>
        </div>
      }
    </header>
  `,
  styles: `
    .site-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
    }

    .nav-inner {
      height: 68px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .desktop-nav {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .nav-link {
      font-size: 0.92rem;
      font-weight: 600;
      color: var(--ink-muted);
      padding: 0.35rem 0;
      border-bottom: 2px solid transparent;

      &:hover {
        color: var(--navy);
      }

      &.is-active {
        color: var(--navy);
        border-bottom-color: var(--blue);
      }
    }

    .nav-right {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .nav-btn {
      padding: 0.55rem 1.05rem;
      font-size: 0.86rem;
    }

    .menu-toggle {
      display: none;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
      width: 38px;
      height: 38px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #ffffff;
      padding: 0 8px;

      span {
        display: block;
        height: 2px;
        width: 100%;
        background: var(--navy);
      }
    }

    .mobile-drawer {
      border-top: 1px solid var(--border);
      background: #ffffff;
      padding: 0.75rem 0 1rem;
    }

    .mobile-drawer-inner {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .mobile-link {
      padding: 0.6rem 0.25rem;
      font-weight: 600;
      color: var(--ink-muted);
    }

    @media (max-width: 860px) {
      .desktop-nav,
      .nav-btn {
        display: none;
      }

      .menu-toggle {
        display: flex;
      }
    }
  `,
})
export class NavbarComponent {
  readonly activeSection = input('home');
  readonly navigateSection = output<string>();
  readonly mobileOpen = signal(false);

  readonly navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'product', label: 'Products' },
    { id: 'segments', label: 'Divisions' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  onNavClick(event: Event, sectionId: string): void {
    event.preventDefault();
    this.mobileOpen.set(false);
    this.navigateSection.emit(sectionId);
  }
}
