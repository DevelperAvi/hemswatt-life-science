import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';
import { AboutCompanyComponent } from './components/about-company/about-company.component';
import { ContactEnquiryComponent } from './components/contact-enquiry/contact-enquiry.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroComponent } from './components/hero/hero.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductShowcaseComponent } from './components/product-showcase/product-showcase.component';
import { SegmentsComponent } from './components/segments/segments.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    ProductShowcaseComponent,
    SegmentsComponent,
    AboutCompanyComponent,
    ContactEnquiryComponent,
    FooterComponent,
  ],
  template: `
    <app-navbar
      [activeSection]="activeSection()"
      (navigateSection)="scrollToSection($event)"
    />

    <main>
      <app-hero (navigateSection)="scrollToSection($event)" />

      <app-product-showcase (requestProductEnquiry)="enquireAbout($event)" />

      <app-segments (enquireDivision)="enquireAbout($event)" />

      <app-about-company />

      <app-contact-enquiry [prefillTopic]="enquiryTopic()" />
    </main>

    <app-footer (navigateSection)="scrollToSection($event)" />
  `,
})
export class App implements AfterViewInit, OnDestroy {
  readonly activeSection = signal('home');
  readonly enquiryTopic = signal<string | null>(null);

  private observer: IntersectionObserver | null = null;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sectionIds = ['home', 'product', 'segments', 'about', 'contact'];
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        this.observer.observe(el);
      }
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  scrollToSection(sectionId: string): void {
    this.activeSection.set(sectionId);
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  enquireAbout(topic: string): void {
    this.enquiryTopic.set(topic);
    this.scrollToSection('contact');
  }
}
