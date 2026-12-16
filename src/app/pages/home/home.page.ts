import { AfterViewInit, Component, OnDestroy, inject } from '@angular/core';
import { AboutCompanyComponent } from '../../components/about-company/about-company.component';
import { ContactEnquiryComponent } from '../../components/contact-enquiry/contact-enquiry.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { ProductShowcaseComponent } from '../../components/product-showcase/product-showcase.component';
import { SegmentsComponent } from '../../components/segments/segments.component';
import { NavigationService } from '../../services/navigation.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroComponent,
    ProductShowcaseComponent,
    SegmentsComponent,
    AboutCompanyComponent,
    ContactEnquiryComponent,
  ],
  template: `
    <app-hero (navigateSection)="nav.goToSection($event)" />
    <app-product-showcase (requestProductEnquiry)="nav.enquireAbout($event)" />
    <app-segments (enquireDivision)="nav.enquireAbout($event)" />
    <app-about-company />
    <app-contact-enquiry [prefillTopic]="nav.enquiryTopic()" />
  `,
})
export class HomePage implements AfterViewInit, OnDestroy {
  readonly nav = inject(NavigationService);

  private observer: IntersectionObserver | null = null;

  constructor() {
    inject(SeoService).setHome();
    this.nav.activeSection.set('home');
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.nav.activeSection.set(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 },
    );

    for (const id of ['home', 'product', 'segments', 'about', 'contact']) {
      const el = document.getElementById(id);
      if (el) {
        this.observer.observe(el);
      }
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
