import { Component, output } from '@angular/core';
import { COMPANY_PROFILE } from '../../data/hemswatt.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="home" class="hero-canvas">
      <img
        class="hero-photo"
        src="images/cloxoderm-hero-clean.jpg"
        alt="HemsWatt Life Science presenter holding CloxoDerm 4X Cream"
        width="1376"
        height="768"
        fetchpriority="high"
      />
      <div class="hero-scrim" aria-hidden="true"></div>

      <div class="container hero-inner">
        <div class="hero-copy">
          <span class="hero-kicker">{{ company.brandName }}</span>
          <h1>{{ company.tagline }}</h1>
          <p>
            {{ company.businessSegments }} healthcare formulations from {{ company.headOffice }}.
          </p>

          <div class="hero-actions">
            <button type="button" class="btn btn-primary" (click)="navigateSection.emit('product')">
              View CloxoDerm™ 4X
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              (click)="navigateSection.emit('contact')"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero-canvas {
      position: relative;
      min-height: 540px;
      background: #f5f7fa;
      display: flex;
      align-items: center;
      overflow: hidden;
      border-bottom: 1px solid var(--border);
    }

    .hero-photo {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: right center;
    }

    .hero-scrim {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        95deg,
        #ffffff 36%,
        rgba(255, 255, 255, 0.92) 50%,
        rgba(255, 255, 255, 0.18) 68%,
        rgba(255, 255, 255, 0) 84%
      );
    }

    .hero-inner {
      position: relative;
      z-index: 2;
      padding: 4.5rem 0;
    }

    .hero-copy {
      max-width: 500px;
    }

    .hero-kicker {
      display: inline-block;
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--blue);
    }

    h1 {
      margin-top: 0.75rem;
      font-size: clamp(2.25rem, 4.2vw, 3.35rem);
      font-weight: 800;
    }

    p {
      margin-top: 0.9rem;
      font-size: 1.05rem;
      color: var(--ink-muted);
    }

    .hero-actions {
      margin-top: 1.75rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    @media (max-width: 960px) {
      .hero-canvas {
        min-height: auto;
        flex-direction: column;
      }

      .hero-photo {
        position: static;
        height: 320px;
        object-position: 75% top;
        order: 2;
      }

      .hero-scrim {
        display: none;
      }

      .hero-inner {
        padding: 2.75rem 0 2rem;
      }
    }
  `,
})
export class HeroComponent {
  readonly navigateSection = output<string>();
  readonly company = COMPANY_PROFILE;
}
