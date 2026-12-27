import { Component, input } from '@angular/core';
import { ProductImage } from '../../data/hemswatt.data';

/** A pack standing on a round studio platform. */
@Component({
  selector: 'app-pack-stand',
  standalone: true,
  template: `
    <svg viewBox="0 0 1000 580" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="stand-top-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#4b96dd" />
          <stop offset="0.5" stop-color="#1b5cab" />
          <stop offset="1" stop-color="#0d3a78" />
        </linearGradient>
        <linearGradient id="stand-side-dark">
          <stop offset="0" stop-color="#0a2c5f" />
          <stop offset="0.35" stop-color="#1a559e" />
          <stop offset="1" stop-color="#051a3c" />
        </linearGradient>
        <linearGradient id="stand-top-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="1" stop-color="#eef2f6" />
        </linearGradient>
        <linearGradient id="stand-side-light">
          <stop offset="0" stop-color="#ccd6e0" />
          <stop offset="0.35" stop-color="#fbfcfd" />
          <stop offset="1" stop-color="#b9c5d2" />
        </linearGradient>
      </defs>
      <path
        d="M0 220V350C0 472 224 570 500 570S1000 472 1000 350V220Z"
        [attr.fill]="'url(#stand-side-' + tone() + ')'"
      />
      <ellipse
        cx="500"
        cy="220"
        rx="499"
        ry="219"
        [attr.fill]="'url(#stand-top-' + tone() + ')'"
        [attr.stroke]="tone() === 'dark' ? '#f0b02a' : '#ffffff'"
        stroke-width="3"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    <img
      [src]="image().src"
      [alt]="image().alt"
      [attr.width]="image().width"
      [attr.height]="image().height"
      [attr.loading]="priority() ? null : 'lazy'"
      [attr.fetchpriority]="priority() ? 'high' : null"
    />
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      width: 100%;
      padding: 0 8% 11%;
    }

    svg {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: 50%;
      overflow: visible;
      filter: drop-shadow(0 30px 30px rgba(5, 23, 59, 0.28));
    }

    img {
      position: relative;
      width: 100%;
    }
  `,
})
export class PackStandComponent {
  readonly image = input.required<ProductImage>();
  readonly tone = input<'light' | 'dark'>('light');
  readonly priority = input(false);
}
