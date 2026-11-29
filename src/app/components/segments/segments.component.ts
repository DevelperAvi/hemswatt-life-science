import { Component, output } from '@angular/core';
import { BUSINESS_DIVISIONS } from '../../data/hemswatt.data';

@Component({
  selector: 'app-segments',
  standalone: true,
  template: `
    <section id="segments" class="section section-tint">
      <div class="container">
        <div class="section-title">
          <span class="label">Divisions</span>
          <h2>Business Segments</h2>
          <p>Focused across prescription Allopathic care and Nutraceutical formulations.</p>
        </div>

        <div class="division-grid">
          @for (div of divisions; track div.id) {
            <article class="division-card">
              <h3>{{ div.name }}</h3>
              <p>{{ div.description }}</p>

              <ul>
                @for (item of div.focusAreas; track item) {
                  <li>{{ item }}</li>
                }
              </ul>

              <button type="button" class="link-btn" (click)="enquireDivision.emit(div.name)">
                Enquire about {{ div.name }} →
              </button>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .division-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.5rem;
    }

    .division-card {
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.75rem;
      display: flex;
      flex-direction: column;

      h3 {
        font-size: 1.28rem;
      }

      p {
        margin-top: 0.6rem;
        color: var(--ink-muted);
        font-size: 0.94rem;
      }

      ul {
        margin: 1rem 0 1.35rem;
        padding-left: 1.1rem;
        color: var(--ink);
        font-size: 0.9rem;
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
      }
    }

    .link-btn {
      margin-top: auto;
      align-self: flex-start;
      border: 0;
      background: transparent;
      padding: 0;
      color: var(--blue);
      font-weight: 600;
      font-size: 0.88rem;

      &:hover {
        text-decoration: underline;
      }
    }

    @media (max-width: 780px) {
      .division-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class SegmentsComponent {
  readonly enquireDivision = output<string>();
  readonly divisions = BUSINESS_DIVISIONS;
}
