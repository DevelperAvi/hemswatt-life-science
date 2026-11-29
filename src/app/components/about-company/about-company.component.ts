import { Component, signal } from '@angular/core';
import { COMPANY_FACT_ROWS, COMPANY_PROFILE } from '../../data/hemswatt.data';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

@Component({
  selector: 'app-about-company',
  standalone: true,
  imports: [BrandLogoComponent],
  template: `
    <section id="about" class="section">
      <div class="container about-grid">
        <div class="about-copy">
          <div class="section-title" style="margin-bottom: 1.5rem">
            <span class="label">About</span>
            <h2>{{ company.brandName }}</h2>
            <p>
              Established in {{ company.establishment }} as a {{ company.businessType }} led by
              Proprietor {{ company.proprietor }}, serving clinicians, pharmacies, and healthcare
              partners from {{ company.headOffice }}.
            </p>
          </div>

          <div class="logo-box">
            <app-brand-logo [iconSize]="50" [showTagline]="true" />
          </div>
        </div>

        <div class="facts-card">
          <div class="facts-head">
            <h3>Company Details</h3>
            @if (copiedLabel()) {
              <span class="copy-toast">Copied {{ copiedLabel() }}</span>
            }
          </div>

          <dl class="facts-list">
            @for (row of factRows; track row.label) {
              <div class="facts-row">
                <dt>{{ row.label }}</dt>
                <dd>
                  @if (row.href) {
                    <a [href]="row.href">{{ row.value }}</a>
                  } @else {
                    <span>{{ row.value }}</span>
                  }
                  @if (row.copyable) {
                    <button
                      type="button"
                      class="copy-btn"
                      (click)="copyValue(row.label, row.copyable)"
                      [attr.aria-label]="'Copy ' + row.label"
                    >
                      Copy
                    </button>
                  }
                </dd>
              </div>
            }
          </dl>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about-grid {
      display: grid;
      grid-template-columns: 0.85fr 1.15fr;
      gap: 2.5rem;
      align-items: start;
    }

    .logo-box {
      padding: 1.35rem;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--surface-alt);
      display: inline-block;
    }

    .facts-card {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.5rem 1.75rem;
      background: #ffffff;
    }

    .facts-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;

      h3 {
        font-size: 1.12rem;
      }
    }

    .copy-toast {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--blue);
    }

    .facts-list {
      margin: 0;
    }

    .facts-row {
      display: grid;
      grid-template-columns: 150px 1fr;
      gap: 0.75rem;
      padding: 0.62rem 0;
      border-bottom: 1px solid var(--border);
      align-items: center;

      &:last-child {
        border-bottom: 0;
      }

      dt {
        font-size: 0.84rem;
        color: var(--ink-subtle);
        font-weight: 600;
      }

      dd {
        margin: 0;
        font-size: 0.92rem;
        font-weight: 600;
        color: var(--ink);
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;

        a {
          color: var(--blue);

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }

    .copy-btn {
      border: 1px solid var(--border);
      background: var(--surface-alt);
      color: var(--ink-muted);
      border-radius: 6px;
      padding: 0.18rem 0.5rem;
      font-size: 0.72rem;
      font-weight: 600;

      &:hover {
        border-color: var(--navy);
        color: var(--navy);
      }
    }

    @media (max-width: 860px) {
      .about-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 520px) {
      .facts-row {
        grid-template-columns: 1fr;
        gap: 0.2rem;
      }
    }
  `,
})
export class AboutCompanyComponent {
  readonly company = COMPANY_PROFILE;
  readonly factRows = COMPANY_FACT_ROWS;
  readonly copiedLabel = signal<string | null>(null);

  copyValue(label: string, text: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    this.copiedLabel.set(label);
    setTimeout(() => {
      if (this.copiedLabel() === label) {
        this.copiedLabel.set(null);
      }
    }, 2200);
  }
}
