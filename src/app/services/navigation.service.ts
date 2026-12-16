import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

/** Moves between home page sections, including from a product page. */
@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly router = inject(Router);

  readonly activeSection = signal('home');
  readonly enquiryTopic = signal<string | null>(null);

  goToSection(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      this.activeSection.set(sectionId);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    void this.router.navigate(['/'], {
      fragment: sectionId === 'home' ? undefined : sectionId,
    });
  }

  enquireAbout(topic: string): void {
    this.enquiryTopic.set(topic);
    this.goToSection('contact');
  }
}
