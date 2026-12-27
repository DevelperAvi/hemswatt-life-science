import { Component } from '@angular/core';
import { COMPANY_PROFILE } from '../../data/hemswatt.data';

@Component({
  selector: 'app-about-company',
  standalone: true,
  template: `
    <section id="about" class="section section-tint">
      <div class="container">
        <div class="banner rise">
          <img
            src="images/cloxoderm-hero-clean.jpg"
            alt="HemsWatt Life Science presenter holding CloxoDerm 4X Cream"
            width="1376"
            height="768"
            loading="lazy"
          />
          <div class="copy">
            <h2>A pharmaceutical company from Bhopal</h2>
            <p>
              We serve clinicians, pharmacies and healthcare partners in India
              and international markets.
            </p>
          </div>
        </div>

        <dl>
          <div>
            <dt>Proprietor</dt>
            <dd>{{ company.proprietor }}</dd>
          </div>
          <div>
            <dt>Business type</dt>
            <dd>{{ company.businessType }}</dd>
          </div>
          <div>
            <dt>Head office</dt>
            <dd>{{ company.headOffice }}</dd>
          </div>
        </dl>
      </div>
    </section>
  `,
  styles: `
    .banner {
      position: relative;
      display: flex;
      align-items: center;
      min-height: 650px;
      overflow: hidden;
      border-radius: 28px;
      box-shadow: 0 30px 70px rgba(6, 27, 73, 0.14);

      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: right 30%;
      }

      /* Lifts the text off the plant and shelf in the photo. */
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, #ffffff 20%, rgba(255, 255, 255, 0.85) 42%, transparent 60%);
      }
    }

    .copy {
      position: relative;
      z-index: 1;
      width: 50%;
      padding: 3.5rem 0 3.5rem 4rem;
    }

    h2 {
      font-size: clamp(2.1rem, 3.7vw, 3.25rem);
      font-weight: 750;
      line-height: 1.08;
      letter-spacing: -0.038em;
      text-wrap: balance;
    }

    .copy p {
      max-width: 36ch;
      margin-top: 1.4rem;
      font-size: 1.2rem;
      line-height: 1.55;
      color: #33435a;
    }

    dl {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3rem;
      margin: 0;
      padding-top: 2.25rem;
    }

    dt {
      color: var(--ink-muted);
    }

    dd {
      margin: 0.1rem 0 0;
      font-size: 1.12rem;
      font-weight: 650;
      color: var(--navy);
    }

    @media (max-width: 800px) {
      .banner {
        display: block;
        min-height: 0;
        background: #ffffff;

        img {
          position: static;
          height: 300px;
        }

        &::after {
          display: none;
        }
      }

      .copy {
        width: auto;
        padding: 1.75rem 1.5rem 2rem;
      }

      dl {
        grid-template-columns: 1fr;
        gap: 1rem;
        padding-top: 1.75rem;
      }
    }
  `,
})
export class AboutCompanyComponent {
  readonly company = COMPANY_PROFILE;
}
