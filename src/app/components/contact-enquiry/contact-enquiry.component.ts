import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { COMPANY_PROFILE, ENQUIRY_ENDPOINT } from '../../data/hemswatt.data';

const ENQUIRY_TYPES = [
  'PCD / Distribution Enquiry',
  'Doctor / Medical Sample Request',
  'International Export Enquiry',
  'General Corporate Enquiry',
] as const;

@Component({
  selector: 'app-contact-enquiry',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section id="contact" class="section contact">
      <div class="container contact-grid">
        <div class="contact-info">
          <div class="section-title" style="margin-bottom: 1.5rem">
            <h2>Talk to our team</h2>
            <p>Reach out for distribution, product literature, or general enquiries.</p>
          </div>

          <dl class="contact-list">
            <div>
              <dt>Phone</dt>
              <dd>
                <a [href]="company.phoneHref">{{ company.phoneDisplay }}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a [href]="company.emailHref">{{ company.email }}</a>
              </dd>
            </div>
            <div>
              <dt>Office Address</dt>
              <dd>
                {{ company.address }}
                <a
                  class="map-link"
                  href="https://maps.google.com/?q=BMHRC+Hospital+Bhopal+462038"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Google Maps ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div class="form-card">
          @if (submittedRef(); as refId) {
            <div class="success-box" role="status">
              <span class="ref-tag">Ref #{{ refId }}</span>
              <h3>Thank you, {{ form.controls.name.value }}</h3>
              <p>
                Your enquiry has been sent to HemsWatt Life Science. Please keep the reference
                number.
              </p>

              <div class="summary-preview">
                <div><strong>Type:</strong> {{ form.controls.enquiryType.value }}</div>
                <div><strong>Phone:</strong> {{ form.controls.phone.value }}</div>
                <div><strong>Email:</strong> {{ form.controls.email.value }}</div>
                <div><strong>Message:</strong> {{ form.controls.message.value }}</div>
              </div>

              <div class="success-actions">
                <button type="button" class="btn btn-secondary" (click)="resetForm()">
                  New Enquiry
                </button>
              </div>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
              <label class="field">
                <span>Enquiry Type</span>
                <select formControlName="enquiryType">
                  @for (type of enquiryTypes; track type) {
                    <option [value]="type">{{ type }}</option>
                  }
                </select>
              </label>

              <div class="field-row">
                <label class="field">
                  <span>Full Name *</span>
                  <input type="text" formControlName="name" autocomplete="name" placeholder="Your name" />
                  @if (showError('name')) {
                    <small class="error">Please enter your name.</small>
                  }
                </label>

                <label class="field">
                  <span>Clinic / Firm</span>
                  <input type="text" formControlName="organization" autocomplete="organization" placeholder="Optional" />
                </label>
              </div>

              <div class="field-row">
                <label class="field">
                  <span>Phone *</span>
                  <input type="tel" formControlName="phone" autocomplete="tel" placeholder="+91 98XXXXXXXX" />
                  @if (showError('phone')) {
                    <small class="error">Enter a valid phone number.</small>
                  }
                </label>

                <label class="field">
                  <span>Email *</span>
                  <input type="email" formControlName="email" autocomplete="email" placeholder="you@example.com" />
                  @if (showError('email')) {
                    <small class="error">Enter a valid email.</small>
                  }
                </label>
              </div>

              <label class="field">
                <span>Message *</span>
                <textarea
                  rows="4"
                  formControlName="message"
                  placeholder="Write your enquiry..."
                ></textarea>
                @if (showError('message')) {
                  <small class="error">Please enter at least 10 characters.</small>
                }
              </label>

              <div class="extra-field" aria-hidden="true">
                <label>
                  Website
                  <input type="text" formControlName="website" tabindex="-1" autocomplete="off" />
                </label>
              </div>

              @if (submitError()) {
                <div class="send-error" role="alert">
                  <p>
                    Sorry, your enquiry could not be sent. Please send it from your email app or
                    call {{ company.phoneDisplay }}.
                  </p>
                  <a [href]="mailtoSummaryHref()" class="btn btn-secondary">Send via Email App</a>
                </div>
              }

              <button type="submit" class="btn btn-primary submit-btn" [disabled]="submitting()">
                {{ submitting() ? 'Sending...' : 'Send Enquiry' }}
              </button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .contact {
      background: radial-gradient(circle at 20% 20%, #15529f, #082657 55%, #05173b);

      h2 {
        color: #ffffff;
      }

      .section-title p {
        color: #d3e3f5;
      }
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 0.85fr 1.15fr;
      gap: 4rem;
      align-items: start;
    }

    .contact-list {
      margin: 0;
      display: flex;
      flex-direction: column;

      > div {
        padding: 1.35rem 0;
        border-top: 1px solid rgba(255, 255, 255, 0.18);
      }

      dt {
        color: #b5cbe4;
      }

      dd {
        margin: 0.2rem 0 0;
        font-size: 1.3rem;
        font-weight: 650;
        color: #ffffff;

        a {
          color: #ffd45e;

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }

    .map-link {
      display: block;
      margin-top: 0.25rem;
      font-size: 0.95rem;
    }

    .form-card {
      background: #ffffff;
      border-radius: 24px;
      padding: clamp(1.35rem, 4vw, 2.75rem);
      box-shadow: 0 24px 60px rgba(6, 27, 73, 0.1);
    }

    .field-row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 1rem;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      margin-bottom: 1.15rem;

      span {
        font-size: 0.95rem;
        font-weight: 600;
        color: var(--navy);
      }

      input,
      select,
      textarea {
        width: 100%;
        padding: 0.9rem 1.05rem;
        border-radius: 12px;
        border: 1px solid #c3cfde;
        font-family: inherit;
        font-size: 1rem;
        color: var(--ink);
        background-color: #f7fafd;
        transition:
          border-color 0.2s ease,
          background-color 0.2s ease,
          box-shadow 0.2s ease;

        &:hover {
          border-color: #8aa0bb;
        }

        &.ng-invalid.ng-touched {
          border-color: #dc2626;
        }

        &:focus {
          background-color: #ffffff;
          outline: none;
          border-color: var(--blue);
          box-shadow: 0 0 0 3px rgba(21, 89, 184, 0.18);
        }
      }
    }

    .field select {
      padding-right: 3rem;
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23061b49' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 1rem center;
      background-size: 20px;
      cursor: pointer;
    }

    .field textarea {
      min-height: 130px;
      resize: vertical;
    }

    .error {
      color: #dc2626;
      font-size: 0.88rem;
      font-weight: 600;
    }

    .extra-field {
      position: absolute;
      left: -9999px;
    }

    .send-error {
      margin-bottom: 1rem;
      padding: 0.9rem 1rem;
      border: 1px solid #fecaca;
      border-radius: 8px;
      background: #fef2f2;
      font-size: 0.88rem;

      p {
        margin-bottom: 0.75rem;
      }
    }

    .submit-btn {
      width: 100%;
    }

    .ref-tag {
      display: inline-block;
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--blue);
      margin-bottom: 0.4rem;
    }

    .success-box p {
      margin-top: 0.4rem;
      color: var(--ink-muted);
    }

    .summary-preview {
      margin: 1rem 0;
      padding: 0.9rem 1rem;
      border-radius: 8px;
      background: var(--surface-alt);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      font-size: 0.88rem;
    }

    .success-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    @media (max-width: 860px) {
      .contact-grid {
        grid-template-columns: 1fr;
        gap: 1.75rem;
      }
    }

    @media (max-width: 560px) {
      .field-row {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ContactEnquiryComponent {
  private readonly fb = inject(FormBuilder);

  readonly prefillTopic = input<string | null>(null);
  readonly company = COMPANY_PROFILE;
  readonly enquiryTypes = ENQUIRY_TYPES;
  readonly submittedRef = signal<string | null>(null);
  readonly submitting = signal(false);
  readonly submitError = signal(false);

  readonly form = this.fb.nonNullable.group({
    enquiryType: [ENQUIRY_TYPES[0] as string],
    name: ['', [Validators.required, Validators.minLength(2)]],
    organization: [''],
    phone: ['', [Validators.required, Validators.minLength(8)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    // Hidden from people; bots that fill it in are ignored by the server.
    website: [''],
  });

  constructor() {
    effect(() => {
      const topic = this.prefillTopic();
      if (topic) {
        this.submittedRef.set(null);
        this.form.controls.message.setValue(
          `Hello HemsWatt Life Science team, I would like information regarding ${topic}.`,
        );
      }
    });
  }

  showError(field: 'name' | 'phone' | 'email' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }

  async onSubmit(): Promise<void> {
    if (this.submitting()) {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitError.set(false);
    this.submitting.set(true);
    const referenceId = `HLS-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      const res = await fetch(new URL(ENQUIRY_ENDPOINT, document.baseURI), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ referenceId, ...this.form.getRawValue() }),
      });
      const result = (await res.json()) as { ok?: boolean };
      if (!res.ok || result.ok !== true) {
        throw new Error(`HTTP ${res.status}`);
      }
      this.submittedRef.set(referenceId);
    } catch {
      this.submitError.set(true);
    } finally {
      this.submitting.set(false);
    }
  }

  mailtoSummaryHref(): string {
    const v = this.form.getRawValue();
    const subject = encodeURIComponent(`[${v.enquiryType}] Enquiry from ${v.name}`);
    const body = encodeURIComponent(
      `Name: ${v.name}\nOrganization: ${v.organization || 'N/A'}\nPhone: ${v.phone}\nEmail: ${v.email}\n\nMessage:\n${v.message}`,
    );
    return `mailto:${this.company.email}?subject=${subject}&body=${body}`;
  }

  resetForm(): void {
    this.submittedRef.set(null);
    this.submitError.set(false);
    this.form.reset({
      enquiryType: ENQUIRY_TYPES[0],
      name: '',
      organization: '',
      phone: '',
      email: '',
      message: '',
      website: '',
    });
  }
}
