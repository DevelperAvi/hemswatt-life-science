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
          <app-brand-logo [iconSize]="46" />
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          @for (item of navItems; track item.id) {
            <a
              [href]="'#' + item.id"
              class="nav-link"
              [class.mobile-only]="item.id === 'contact'"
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
                [class.is-active]="activeSection() === item.id"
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
      height: 76px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .desktop-nav {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .nav-link {
      font-size: 1rem;
      font-weight: 600;
      color: var(--ink-muted);
      padding: 0.35rem 0;
      border-bottom: 2px solid transparent;
      transition:
        color 0.2s ease,
        border-color 0.2s ease;

      &:hover {
        color: var(--navy);
        border-bottom-color: #c3cfde;
      }

      &.is-active {
        color: var(--navy);
        border-bottom-color: var(--blue);
      }
    }

    /* The Contact Us button already covers this on wide screens. */
    .mobile-only {
      display: none;
    }

    .nav-right {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .nav-btn {
      min-height: 46px;
      padding: 0.55rem 1.25rem;
      font-size: 0.96rem;
    }

    .menu-toggle {
      display: none;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
      width: 46px;
      height: 46px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: #ffffff;
      padding: 0 12px;

      span {
        display: block;
        height: 2px;
        width: 100%;
        border-radius: 2px;
        background: var(--navy);
        transition:
          transform 0.25s ease,
          opacity 0.2s ease;
      }

      &[aria-expanded='true'] {
        span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }

        span:nth-child(2) {
          opacity: 0;
        }

        span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }
      }
    }

    /* Opens over the page, so the content below does not jump. */
    .mobile-drawer {
      position: absolute;
      inset: 100% 0 auto;
      box-shadow: 0 24px 40px rgba(6, 27, 73, 0.16);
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
      padding: 0.8rem 1rem;
      border-radius: 10px;
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--ink-muted);

      &.is-active {
        background: #eaf2fb;
        color: var(--navy);
      }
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
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  onNavClick(event: Event, sectionId: string): void {
    event.preventDefault();
    this.mobileOpen.set(false);
    this.navigateSection.emit(sectionId);
  }
}
