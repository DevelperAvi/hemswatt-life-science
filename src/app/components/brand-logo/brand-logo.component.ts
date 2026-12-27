import { Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  standalone: true,
  template: `
    <div
      class="brand-lockup"
      [class.is-dark]="theme() === 'dark'"
      [class.is-stacked]="stacked()"
      [style.--emblem.px]="iconSize()"
    >
      <svg
        class="brand-emblem"
        viewBox="0 0 100 100"
        [attr.width]="iconSize()"
        [attr.height]="iconSize()"
        role="img"
        aria-label="HemsWatt Life Science emblem"
      >
        <defs>
          <linearGradient id="hw-navy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#1f4a75" />
            <stop offset="0.5" stop-color="#0f2c4c" />
            <stop offset="1" stop-color="#081a2f" />
          </linearGradient>
          <linearGradient id="hw-letter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.35" stop-color="#ffffff" />
            <stop offset="1" stop-color="#dbe6f1" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="12" fill="url(#hw-navy)" />
        <rect x="3.2" y="3.2" width="93.6" height="93.6" rx="9.4" fill="#ffffff" />
        <rect x="6.6" y="6.6" width="86.8" height="86.8" rx="6.4" fill="url(#hw-navy)" />
        <path d="M23.2 18H37.2V43H62.8V18H76.8V82.5H62.8V55.5H37.2V82.5H23.2Z" fill="url(#hw-letter)" />
      </svg>

      <div class="brand-text">
        <span class="brand-title">HEMSWATT</span>
        <span class="brand-sub">LIFE SCIENCE</span>
        @if (showTagline()) {
          <span class="brand-tagline">Healing Begins with HemsWatt</span>
        }
      </div>
    </div>
  `,
  styles: `
    .brand-lockup {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--emblem) * 0.26);
      color: #0c2540;
      user-select: none;
    }

    .brand-emblem {
      flex-shrink: 0;
      display: block;
      filter: drop-shadow(0 3px 6px rgba(8, 26, 47, 0.22));
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      line-height: 1;
      white-space: nowrap;
    }

    .brand-title,
    .brand-sub {
      font-family: 'HemsWatt Brand', Arial, Helvetica, sans-serif;
    }

    .brand-title {
      font-weight: 800;
      font-size: calc(var(--emblem) * 0.55);
      letter-spacing: -0.015em;
    }

    .brand-sub {
      margin-top: 0.42em;
      font-weight: 500;
      font-size: calc(var(--emblem) * 0.255);
      letter-spacing: 0.3em;
      margin-right: -0.3em;
      color: #3d5672;
    }

    .brand-tagline {
      margin-top: 1rem;
      font-size: 0.95rem;
      font-weight: 500;
      color: #3d5672;
    }

    .is-stacked {
      flex-direction: column;
      gap: calc(var(--emblem) * 0.2);
    }

    .is-stacked .brand-emblem {
      filter: drop-shadow(0 10px 18px rgba(8, 26, 47, 0.28));
    }

    .is-stacked .brand-text {
      align-items: center;
    }

    .is-stacked .brand-title {
      font-size: calc(var(--emblem) * 0.435);
    }

    .is-stacked .brand-sub {
      font-size: calc(var(--emblem) * 0.215);
      letter-spacing: 0.16em;
      margin-right: -0.16em;
    }

    .is-dark {
      color: #ffffff;
    }

    .is-dark .brand-sub,
    .is-dark .brand-tagline {
      color: #b9cbe0;
    }
  `,
})
export class BrandLogoComponent {
  readonly iconSize = input(42);
  readonly theme = input<'light' | 'dark'>('light');
  readonly showTagline = input(false);
  readonly stacked = input(false);
}
