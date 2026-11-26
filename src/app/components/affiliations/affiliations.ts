import { Component } from '@angular/core';

interface Affiliation {
  name: string;
  short: string;
  scope: string;
  url: string;
  /** Optional logo path (use only with permission). The short name is shown otherwise. */
  logo: string;
}

@Component({
  selector: 'app-affiliations',
  standalone: true,
  template: `
    <section class="affiliations" aria-labelledby="affiliations-title">
      <div class="inner">
        <p id="affiliations-title" class="title">
          Proudly part of the global education movement
        </p>

        <ul>
          @for (org of affiliations; track org.short) {
            <li>
              <a [attr.href]="org.url || null"
                 [attr.target]="org.url ? '_blank' : null"
                 [attr.rel]="org.url ? 'noopener' : null">
                @if (org.logo) {
                  <img [src]="org.logo" [alt]="org.name" height="44" loading="lazy" />
                } @else {
                  <span class="short">{{ org.short }}</span>
                  <span class="name">
                    {{ org.name }}
                    <small>{{ org.scope }}</small>
                  </span>
                }
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .affiliations { padding: 50px 5%; border-top: 1px solid #e3ece6; border-bottom: 1px solid #e3ece6; }
    .inner { max-width: 1350px; margin: 0 auto; text-align: center; }
    .title {
      color: #556274;
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      margin-bottom: 26px;
    }
    ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px 50px; }
    a {
      display: flex;
      align-items: center;
      gap: 14px;
      text-decoration: none;
      text-align: left;
      filter: grayscale(1);
      opacity: .75;
      transition: filter .3s, opacity .3s;
    }
    a[href]:hover, a[href]:focus-visible { filter: none; opacity: 1; }
    .short {
      display: grid;
      place-items: center;
      min-width: 56px;
      height: 56px;
      padding: 0 10px;
      border-radius: 12px;
      background: #e5f4ea;
      color: var(--zimta-green);
      font-weight: 900;
      font-size: 16px;
    }
    .name { color: #14251c; font-weight: 700; font-size: 15px; line-height: 1.3; }
    small { display: block; color: #556274; font-weight: 500; font-size: 13px; }
  `
})
export class Affiliations {
  /* TODO: confirm current affiliations with the Secretariat before launch. */
  readonly affiliations: Affiliation[] = [
    {
      name: 'Education International',
      short: 'EI',
      scope: 'Global federation of education unions',
      url: 'https://www.ei-ie.org',
      logo: ''
    },
    {
      name: "Southern Africa Teachers' Organisation",
      short: 'SATO',
      scope: 'Regional teacher organisations',
      url: '', // TODO: add official website if available
      logo: ''
    }
  ];
}
