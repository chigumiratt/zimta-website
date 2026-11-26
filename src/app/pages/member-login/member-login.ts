import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-member-login',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="std-page">
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a routerLink="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Member Portal</span>
          </nav>
          <h1>Member Portal</h1>
          <p>
            A secure online space for ZIMTA members is on its way.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container portal-grid">
          <div>
            <span class="tag">Coming soon</span>
            <h2>Manage your membership online</h2>
            <p class="lead">
              We're building a member portal so you can take care of
              your membership without visiting an office. Until it
              launches, our team is happy to help you directly.
            </p>

            <div class="actions">
              <a routerLink="/contact" class="btn-solid">
                Contact the membership team <span aria-hidden="true">→</span>
              </a>
              <a routerLink="/membership/register" class="btn-ghost">
                Apply for membership
              </a>
            </div>
          </div>

          <ul class="features">
            @for (feature of features; track feature.title) {
              <li class="card">
                <span class="icon" aria-hidden="true">{{ feature.icon }}</span>
                <div>
                  <h3>{{ feature.title }}</h3>
                  <p>{{ feature.text }}</p>
                </div>
              </li>
            }
          </ul>
        </div>
      </section>
    </main>
  `,
  styles: `
    .portal-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: start;
    }
    h2 { font-size: clamp(28px, 3.5vw, 40px); font-weight: 800; color: #14251c; margin: 16px 0; line-height: 1.2; }
    .lead { color: #556274; font-size: 16px; line-height: 1.8; }
    .features { display: grid; gap: 16px; }
    .features .card { display: flex; gap: 18px; align-items: flex-start; padding: 22px 24px; }
    .features h3 { margin-top: 0; }
    .features p { margin: 0; }
    .icon {
      flex: none;
      display: grid;
      place-items: center;
      width: 46px;
      height: 46px;
      border-radius: 12px;
      background: #e5f4ea;
      font-size: 22px;
    }
    @media (max-width: 860px) {
      .portal-grid { grid-template-columns: 1fr; gap: 36px; }
    }
  `
})
export class MemberLogin {
  readonly features = [
    { icon: '🪪', title: 'Membership status', text: 'Check your membership details and download proof of membership.' },
    { icon: '🧾', title: 'Subscriptions', text: 'View your subscription history and stop-order deductions.' },
    { icon: '⚖️', title: 'Support requests', text: 'Request legal or welfare assistance and track its progress.' },
    { icon: '🎓', title: 'Training & events', text: 'Register for workshops and access professional development material.' }
  ];
}
