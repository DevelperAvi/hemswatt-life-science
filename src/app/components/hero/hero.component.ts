import { Component, afterNextRender, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY_PROFILE, PRODUCTS } from '../../data/hemswatt.data';
import { PackStandComponent } from '../pack-stand/pack-stand.component';

const MIN_SWIPE_PX = 45;

/** Home page banner: a brand slide followed by one slide per product. */
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, PackStandComponent],
  template: `
    <section
      id="home"
      class="hero"
      aria-roledescription="carousel"
      aria-label="HemsWatt highlights"
      (touchstart)="onTouchStart($event)"
      (touchend)="onTouchEnd($event)"
    >
      <svg class="ribbon" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ribbon-gold" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stop-color="#b97708" stop-opacity="0" />
            <stop offset="0.35" stop-color="#dd9a14" />
            <stop offset="0.65" stop-color="#ffd662" />
            <stop offset="1" stop-color="#eeae25" />
          </linearGradient>
          <linearGradient id="ribbon-cyan" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0.2" stop-color="#2ba6e0" stop-opacity="0" />
            <stop offset="1" stop-color="#2ba6e0" stop-opacity="0.75" />
          </linearGradient>
        </defs>
        <path d="M800 760C1010 640 1290 420 1440 60V250C1300 510 1100 680 900 760Z" fill="url(#ribbon-cyan)" />
        <path d="M760 760C980 640 1270 390 1440 0V56C1280 430 1030 660 816 760Z" fill="url(#ribbon-gold)" />
      </svg>

      <div class="slides" [attr.aria-live]="playing() ? 'off' : 'polite'">
        <div
          class="slide"
          role="group"
          aria-roledescription="slide"
          [attr.aria-label]="'1 of ' + slideCount"
          [class.is-active]="current() === 0"
          [attr.inert]="current() === 0 ? null : ''"
        >
          <div class="container slide-inner">
            <div class="copy">
              <h1>{{ company.tagline }}</h1>
              <p>
                {{ company.businessSegments }} healthcare formulations from
                {{ company.headOffice }}.
              </p>
              <div class="actions">
                <button type="button" class="btn btn-gold" (click)="navigateSection.emit('product')">
                  View Products
                </button>
                <button
                  type="button"
                  class="btn btn-ghost"
                  (click)="navigateSection.emit('contact')"
                >
                  Enquire Now
                </button>
              </div>
            </div>
            <div class="visual range">
              @for (product of featured; track product.slug) {
                <app-pack-stand [image]="product.packImage" tone="dark" [priority]="true" />
              }
            </div>
          </div>
        </div>

        @for (product of products; track product.slug; let i = $index) {
          <div
            class="slide"
            role="group"
            aria-roledescription="slide"
            [attr.aria-label]="i + 2 + ' of ' + slideCount"
            [class.is-active]="current() === i + 1"
            [attr.inert]="current() === i + 1 ? null : ''"
          >
            <div class="container slide-inner">
              <div class="copy">
                <h2>{{ product.name }}</h2>
                <p>{{ product.compositionLine }}</p>
                <p class="meta">{{ product.packSize }}. Prescription only (Rx).</p>
                <div class="actions">
                  <a class="btn btn-gold" [routerLink]="['/products', product.slug]">
                    View Details
                  </a>
                  <button
                    type="button"
                    class="btn btn-ghost"
                    (click)="enquireProduct.emit(product.name)"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
              <div class="visual">
                <app-pack-stand [image]="product.packImage" tone="dark" [priority]="true" />
              </div>
            </div>
          </div>
        }
      </div>

      <div class="container controls">
        <div class="tabs">
          @for (label of slideLabels; track label; let i = $index) {
            <button
              type="button"
              class="tab"
              [class.is-active]="current() === i"
              [attr.aria-current]="current() === i ? 'true' : null"
              [attr.aria-label]="'Show ' + label"
              (click)="choose(i)"
            >
              <!-- Filling this bar times the slide; when it is full the next one shows. -->
              <span class="bar">
                <span
                  [class.run]="playing() && current() === i"
                  (animationend)="show(current() + 1)"
                ></span>
              </span>
              <span class="tab-label">{{ label }}</span>
            </button>
          }
        </div>
        <button type="button" class="arrow step" aria-label="Previous slide" (click)="choose(current() - 1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" class="arrow step" aria-label="Next slide" (click)="choose(current() + 1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <button
          type="button"
          class="arrow"
          [attr.aria-label]="playing() ? 'Pause slides' : 'Play slides'"
          (click)="playing.set(!playing())"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            @if (playing()) {
              <path d="M9 6v12M15 6v12" />
            } @else {
              <path d="M8 5l11 7-11 7z" />
            }
          </svg>
        </button>
      </div>
    </section>
  `,
  styles: `
    .hero {
      position: relative;
      overflow: hidden;
      background: radial-gradient(circle at 72% 38%, #2f86d6 0%, #114a92 30%, #082657 58%, #04122f 100%);
      color: #ffffff;
      touch-action: pan-y;
    }

    .ribbon {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }

    .slides {
      position: relative;
      display: grid;
    }

    .slide {
      grid-area: 1 / 1;
      display: flex;
      align-items: center;
      min-height: clamp(600px, calc(100vh - 76px), 780px);
      opacity: 0;
      visibility: hidden;
      transition:
        opacity 0.6s ease,
        visibility 0.6s;

      .visual {
        transform: translateY(36px) scale(0.96);
        transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      &.is-active {
        opacity: 1;
        visibility: visible;

        .visual {
          transform: none;
        }
      }
    }

    /* The text follows the pack in, one line after another. */
    @media (prefers-reduced-motion: no-preference) {
      .slide .copy > * {
        transform: translateY(22px);
        transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      .slide.is-active .copy > * {
        transform: none;

        &:nth-child(2) {
          transition-delay: 0.07s;
        }

        &:nth-child(n + 3) {
          transition-delay: 0.14s;
        }
      }
    }

    .slide-inner {
      display: grid;
      grid-template-columns: 0.85fr 1fr;
      gap: 3rem;
      align-items: center;
      padding: 2.5rem 0 8rem;
    }

    h1,
    h2 {
      font-size: clamp(2.7rem, 5.6vw, 4.9rem);
      font-weight: 750;
      line-height: 1;
      letter-spacing: -0.038em;
      color: #ffffff;
      text-wrap: balance;
    }

    p {
      margin-top: 1.4rem;
      max-width: 40ch;
      font-size: 1.18rem;
      line-height: 1.55;
      color: #d3e3f5;
    }

    .meta {
      margin-top: 0.6rem;
      font-size: 1rem;
      font-weight: 650;
      color: #ffd45e;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 2.25rem;
    }

    .range {
      display: grid;

      app-pack-stand {
        grid-area: 1 / 1;
      }

      app-pack-stand:first-child {
        width: 66%;
        justify-self: end;
        align-self: start;
      }

      app-pack-stand:last-child {
        width: 66%;
        margin-top: 25%;
      }
    }

    .controls {
      position: absolute;
      inset: auto 0 2rem;
      display: flex;
      align-items: flex-end;
      gap: 0.5rem;
    }

    .tabs {
      display: flex;
      gap: 1.25rem;
      margin-right: auto;
    }

    .tab {
      width: 190px;
      padding: 0.6rem 0 0;
      border: 0;
      background: transparent;
      color: #b5cbe4;
      font-size: 0.98rem;
      font-weight: 600;
      text-align: left;

      &.is-active,
      &:hover {
        color: #ffffff;
      }

      &.is-active .bar > span {
        transform: none;
      }
    }

    .bar {
      display: block;
      height: 3px;
      margin-bottom: 0.65rem;
      overflow: hidden;
      border-radius: 2px;
      background: rgba(255, 255, 255, 0.28);

      > span {
        display: block;
        height: 100%;
        background: #f0b02a;
        transform: scaleX(0);
        transform-origin: left;
      }

      > .run {
        animation: fill 6s linear;
      }
    }

    .hero:hover .run,
    .hero:focus-within .run {
      animation-play-state: paused;
    }

    @keyframes fill {
      from {
        transform: scaleX(0);
      }

      to {
        transform: scaleX(1);
      }
    }

    .arrow {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      padding: 0;
      border: 1px solid rgba(255, 255, 255, 0.45);
      border-radius: 50%;
      background: rgba(4, 18, 47, 0.35);
      transition: background-color 0.2s ease;

      &:hover {
        background: rgba(4, 18, 47, 0.8);
      }

      svg {
        width: 18px;
        fill: none;
        stroke: #ffffff;
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
    }

    /* Keep clear of the floating WhatsApp button. */
    @media (max-width: 1380px) {
      .controls {
        padding-right: 76px;
      }
    }

    @media (max-width: 900px) {
      .hero {
        background: radial-gradient(circle at 60% 68%, #2f86d6 0%, #114a92 32%, #082657 62%, #04122f 100%);
      }

      .ribbon {
        top: 50%;
        height: 50%;
      }

      .slide {
        min-height: 0;
        align-items: stretch;
      }

      .slide-inner {
        grid-template-columns: 1fr;
        align-content: space-between;
        gap: 2rem;
        padding: 2.75rem 0 7rem;
      }

      .visual {
        width: 100%;
        max-width: 500px;
        margin-inline: auto;
      }

      .controls {
        align-items: center;
        bottom: 1.5rem;
      }

      .tabs {
        gap: 0.5rem;
      }

      .tab {
        width: 40px;
        padding: 1rem 0;
      }

      .bar {
        margin: 0;
      }

      .tab-label {
        display: none;
      }
    }

    /* Phones swipe or tap the bars, so only the pause button is needed. */
    @media (max-width: 560px) {
      .step {
        display: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .slide,
      .slide .visual {
        transition: none;
      }
    }
  `,
})
export class HeroComponent {
  readonly navigateSection = output<string>();
  readonly enquireProduct = output<string>();

  readonly company = COMPANY_PROFILE;
  readonly products = PRODUCTS;
  /** Packs grouped on the first slide. */
  readonly featured = PRODUCTS.slice(0, 2);
  readonly slideLabels = ['Our range', ...PRODUCTS.map((p) => p.plainName)];
  readonly slideCount = this.slideLabels.length;

  readonly current = signal(0);
  readonly playing = signal(false);

  private touchStart: { x: number; y: number } | null = null;

  constructor() {
    afterNextRender(() => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true;
      this.playing.set(!reduced);
    });
  }

  show(index: number): void {
    this.current.set((index + this.slideCount) % this.slideCount);
  }

  /** Visitor picked a slide, so stop moving on without them. */
  choose(index: number): void {
    this.playing.set(false);
    this.show(index);
  }

  onTouchStart(event: TouchEvent): void {
    const { clientX: x, clientY: y } = event.changedTouches[0];
    this.touchStart = { x, y };
  }

  onTouchEnd(event: TouchEvent): void {
    if (!this.touchStart) return;
    const dx = event.changedTouches[0].clientX - this.touchStart.x;
    const dy = event.changedTouches[0].clientY - this.touchStart.y;
    this.touchStart = null;
    if (Math.abs(dx) >= MIN_SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      this.choose(this.current() + (dx < 0 ? 1 : -1));
    }
  }
}
