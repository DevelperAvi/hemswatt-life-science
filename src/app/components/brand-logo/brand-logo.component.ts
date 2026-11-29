import { Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  standalone: true,
  template: `
    <div class="brand-lockup" [class.is-dark]="theme() === 'dark'" [class.is-compact]="compact()">
      <svg
        class="brand-emblem"
        viewBox="0 0 100 100"
        [attr.width]="iconSize()"
        [attr.height]="iconSize()"
        role="img"
        aria-label="HemsWatt Life Science emblem"
      >
        <rect x="3" y="3" width="94" height="94" rx="18" fill="#041434" />
        <rect
          x="8.5"
          y="8.5"
          width="83"
          height="83"
          rx="13"
          fill="none"
          stroke="rgba(255,255,255,0.92)"
          stroke-width="2.5"
        />
        <path
          d="M27 21 H42 V44 H58 V21 H73 V79 H58 V56 H43 C36.5 56 32.5 64 31 79 H27 V21 Z"
          fill="#ffffff"
        />
        <path d="M31.5 79 C32.5 62.5 39 54 49 54 H42 V79 H31.5 Z" fill="#041434" />
      </svg>

      <div class="brand-text">
        <span class="brand-title">Hems<span class="brand-accent">Watt</span></span>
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
      gap: 0.78rem;
      user-select: none;
    }

    .brand-emblem {
      flex-shrink: 0;
      display: block;
      filter: drop-shadow(0 6px 14px rgba(4, 20, 52, 0.2));
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      line-height: 1.04;
    }

    .brand-title {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 1.26rem;
      letter-spacing: -0.02em;
      color: var(--navy-900);
    }

    .brand-accent {
      color: var(--blue-600);
    }

    .brand-sub {
      font-size: 0.62rem;
      font-weight: 700;
      letter-spacing: 0.36em;
      color: var(--ink-500);
      margin-top: 3px;
    }

    .brand-tagline {
      margin-top: 4px;
      font-size: 0.73rem;
      font-weight: 600;
      color: var(--blue-600);
    }

    .is-compact .brand-title {
      font-size: 1.14rem;
    }

    .is-dark .brand-title {
      color: #ffffff;
    }

    .is-dark .brand-accent {
      color: var(--cyan-300);
    }

    .is-dark .brand-sub {
      color: rgba(255, 255, 255, 0.68);
    }

    .is-dark .brand-tagline {
      color: var(--cyan-300);
    }
  `,
})
export class BrandLogoComponent {
  readonly iconSize = input(42);
  readonly theme = input<'light' | 'dark'>('light');
  readonly showTagline = input(false);
  readonly compact = input(false);
}
