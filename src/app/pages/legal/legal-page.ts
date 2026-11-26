import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { SITE } from '../../core/site-info';

interface LegalSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

interface LegalDoc {
  title: string;
  intro: string;
  sections: LegalSection[];
}

/*
 * DRAFT TEXT — have ZIMTA's legal advisers review and approve both
 * documents (including alignment with Zimbabwe's Cyber and Data
 * Protection Act [Chapter 12:07]) before the site goes live.
 */
const DOCS: Record<'privacy' | 'terms', LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    intro:
      'This policy explains what personal information the Zimbabwe Teachers\' ' +
      'Association collects through this website, why we collect it and how we protect it.',
    sections: [
      {
        heading: 'Information we collect',
        list: [
          'Details you give us in the contact form: your name, email address, phone number and message.',
          'Details you give us in the membership application: personal, employment and contact information.',
          'Your email address if you subscribe to our newsletter.',
          'Basic technical information, such as your browser type, used to keep the site working and secure.'
        ]
      },
      {
        heading: 'How we use your information',
        list: [
          'To respond to your enquiries and provide member services.',
          'To process and manage membership applications.',
          'To send newsletters and updates you have asked to receive.',
          'To meet our legal and regulatory obligations.'
        ]
      },
      {
        heading: 'Sharing your information',
        paragraphs: [
          'We do not sell your personal information. We share it only with people or ' +
          'organisations who help us deliver our services, such as payroll authorities ' +
          'for subscription deductions, and only when it is necessary or required by law.'
        ]
      },
      {
        heading: 'Keeping your information safe',
        paragraphs: [
          'We take reasonable technical and organisational measures to protect your ' +
          'information from loss, misuse and unauthorised access, and we keep it only ' +
          'for as long as we need it.'
        ]
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You may ask to see the personal information we hold about you, ask us to ' +
          'correct it, or ask us to delete it where we are not required to keep it. ' +
          'You can unsubscribe from our newsletter at any time.'
        ]
      }
    ]
  },
  terms: {
    title: 'Terms of Use',
    intro:
      'By using this website you agree to these terms. Please read them carefully.',
    sections: [
      {
        heading: 'Use of this website',
        paragraphs: [
          'This website provides information about the Zimbabwe Teachers\' Association ' +
          'and its services. You may use it for personal, non-commercial purposes.'
        ]
      },
      {
        heading: 'Accuracy of information',
        paragraphs: [
          'We work to keep the information on this site accurate and up to date, but it ' +
          'is provided for general guidance only. For decisions about your employment or ' +
          'legal position, please contact ZIMTA directly.'
        ]
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'The ZIMTA name, logo and the content of this website belong to the Zimbabwe ' +
          'Teachers\' Association unless stated otherwise. Please ask before reproducing ' +
          'them, except for sharing links or quoting short extracts with acknowledgement.'
        ]
      },
      {
        heading: 'Acceptable use',
        list: [
          'Do not submit false or misleading information through our forms.',
          'Do not attempt to disrupt the website or access it without authorisation.',
          'Do not use the website for any unlawful purpose.'
        ]
      },
      {
        heading: 'Links to other websites',
        paragraphs: [
          'This site may link to other websites. We are not responsible for their content ' +
          'or privacy practices.'
        ]
      },
      {
        heading: 'Changes to these terms',
        paragraphs: [
          'We may update these terms from time to time. The latest version will always ' +
          'be available on this page.'
        ]
      }
    ]
  }
};

@Component({
  selector: 'app-legal-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    @let d = doc();
    <main class="std-page">
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a routerLink="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{{ d.title }}</span>
          </nav>
          <h1>{{ d.title }}</h1>
          <p>{{ d.intro }}</p>
        </div>
      </section>

      <section class="section">
        <div class="narrow prose">
          @for (section of d.sections; track section.heading) {
            <h2>{{ section.heading }}</h2>
            @for (p of section.paragraphs ?? []; track $index) {
              <p>{{ p }}</p>
            }
            @if (section.list) {
              <ul>
                @for (item of section.list; track $index) {
                  <li>{{ item }}</li>
                }
              </ul>
            }
          }

          <h2>Contact us</h2>
          <p>
            Questions about this {{ d.title.toLowerCase() }}? Write to us at
            {{ address }}@if (email) {, or email <a [href]="'mailto:' + email">{{ email }}</a>}.
            You can also use our <a routerLink="/contact">contact form</a>.
          </p>
        </div>
      </section>
    </main>
  `
})
export class LegalPage {
  private readonly route = inject(ActivatedRoute);

  private readonly key = toSignal(
    this.route.data.pipe(map(d => d['doc'] as 'privacy' | 'terms')),
    { initialValue: 'privacy' as const }
  );

  readonly doc = computed(() => DOCS[this.key()]);

  readonly email = SITE.email;
  readonly address =
    `${SITE.address.building}, ${SITE.address.street}, ${SITE.address.city}`;
}
