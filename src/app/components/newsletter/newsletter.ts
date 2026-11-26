import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { FormSubmit } from '../../core/form-submit';

type State = 'idle' | 'sending' | 'sent' | 'offline' | 'error';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form class="newsletter" [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <label for="newsletter-email">Get ZIMTA news in your inbox</label>
      <div class="row">
        <input
          id="newsletter-email"
          type="email"
          formControlName="email"
          placeholder="you@example.com"
          autocomplete="email"
          [attr.aria-invalid]="invalid()"
          aria-describedby="newsletter-status"
        />
        <button type="submit" [disabled]="state() === 'sending'">
          {{ state() === 'sending' ? 'Subscribing…' : 'Subscribe' }}
        </button>
      </div>

      <p id="newsletter-status" class="status" role="status" [class.error]="invalid() || state() === 'error'">
        @if (invalid()) {
          Please enter a valid email address.
        } @else {
          @switch (state()) {
            @case ('sent') { Thank you! You're subscribed. }
            @case ('offline') { Online sign-up opens soon. Thank you for your interest! }
            @case ('error') { Something went wrong. Please try again later. }
            @default { No spam. Unsubscribe at any time. }
          }
        }
      </p>
    </form>
  `,
  styles: `
    .newsletter { display: flex; flex-direction: column; gap: 10px; }
    label { font-weight: 700; color: #fff; font-size: 15px; }
    .row { display: flex; gap: 8px; }
    input {
      flex: 1;
      min-width: 0;
      padding: 12px 14px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, .25);
      background: rgba(255, 255, 255, .08);
      color: #fff;
      font-size: 15px;
    }
    input::placeholder { color: rgba(255, 255, 255, .6); }
    input:focus { outline: none; border-color: var(--zimta-gold); }
    button {
      padding: 12px 18px;
      border: 0;
      border-radius: 8px;
      background: var(--zimta-gold);
      color: #14251c;
      font-weight: 800;
      cursor: pointer;
    }
    button:hover:not(:disabled) { background: #ffd84a; }
    button:disabled { opacity: .7; cursor: wait; }
    .status { min-height: 1.4em; font-size: 13px; color: rgba(255, 255, 255, .75); }
    .status.error { color: #ffb4ab; }
  `
})
export class Newsletter {
  private readonly forms = inject(FormSubmit);

  readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]]
  });

  readonly state = signal<State>('idle');
  readonly invalid = signal(false);

  async submit(): Promise<void> {
    this.invalid.set(this.form.invalid);
    if (this.form.invalid) return;

    this.state.set('sending');
    const result = await this.forms.send('newsletter', this.form.getRawValue());
    this.state.set(result);

    if (result === 'sent') this.form.reset();
  }
}
