import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="std-page not-found">
      <section class="section">
        <div class="narrow">
          <p class="code" aria-hidden="true">404</p>
          <h1>We couldn't find that page</h1>
          <p class="lead">
            The page may have moved, or the link may be mistyped.
            These pages might help instead:
          </p>

          <ul class="links">
            @for (link of links; track link.path) {
              <li>
                <a [routerLink]="link.path">
                  <strong>{{ link.label }}</strong>
                  <span>{{ link.hint }}</span>
                </a>
              </li>
            }
          </ul>

          <div class="actions">
            <a routerLink="/" class="btn-solid">Go to the home page <span aria-hidden="true">→</span></a>
            <a routerLink="/contact" class="btn-ghost">Contact us</a>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: `
    .not-found .section { padding-top: 110px; padding-bottom: 110px; text-align: center; }
    .code {
      font-size: clamp(90px, 16vw, 160px);
      font-weight: 900;
      line-height: 1;
      background: linear-gradient(120deg, var(--zimta-green), var(--zimta-bright) 60%, var(--zimta-gold));
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    h1 { font-size: clamp(28px, 4vw, 40px); font-weight: 800; color: #14251c; margin: 10px 0 14px; }
    .lead { color: #556274; font-size: 17px; line-height: 1.7; }
    .links {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 14px;
      margin: 34px 0 10px;
      text-align: left;
    }
    .links a {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 18px 20px;
      border: 1px solid #e3ece6;
      border-radius: 12px;
      text-decoration: none;
      transition: border-color .2s, box-shadow .2s;
    }
    .links a:hover { border-color: var(--zimta-bright); box-shadow: 0 8px 24px rgba(0, 69, 37, .08); }
    .links strong { color: #14251c; }
    .links span { color: #556274; font-size: 14px; }
    .actions { justify-content: center; }
  `
})
export class NotFound {
  readonly links = [
    { label: 'Membership', path: '/membership', hint: 'Benefits and how to join' },
    { label: 'News & Events', path: '/news', hint: 'Latest updates' },
    { label: 'Resources', path: '/resources', hint: 'Forms and documents' },
    { label: 'FAQ', path: '/faq', hint: 'Common questions answered' }
  ];
}
