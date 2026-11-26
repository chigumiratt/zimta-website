
import { Component, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { FormSubmit } from '../../core/form-submit';
import { MAP_EMBED_URL, MAP_LINK_URL, SITE } from '../../core/site-info';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.scss'
})
export class ContactPage {

  private readonly fb = inject(FormBuilder);

  readonly statusMessage = signal('');

  readonly enquiryTypes = [
    'General Enquiry',
    'Membership',
    'Legal Support',
    'Member Welfare',
    'Professional Development',
    'Media Enquiry',
    'Other'
  ];

  private readonly forms = inject(FormSubmit);

  readonly sending = signal(false);
  readonly statusKind = signal<'success' | 'info' | 'error'>('info');
  readonly mailtoLink = signal('');

  readonly mapLink = MAP_LINK_URL;
  readonly mapEmbed = inject(DomSanitizer)
    .bypassSecurityTrustResourceUrl(MAP_EMBED_URL);

  readonly contactDetails = [
    {
      icon: '📍',
      title: 'Head Office',
      value: `${SITE.address.building}, ${SITE.address.street}, ${SITE.address.city}`,
      href: MAP_LINK_URL
    },
    {
      icon: '📞',
      title: 'Telephone',
      value: SITE.phone || 'To be confirmed',
      href: SITE.phone ? 'tel:' + SITE.phone.replace(/\s/g, '') : ''
    },
    {
      icon: '✉️',
      title: 'Email Address',
      value: SITE.email || 'To be confirmed',
      href: SITE.email ? 'mailto:' + SITE.email : ''
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      value: SITE.whatsapp ? '+' + SITE.whatsapp : '',
      href: SITE.whatsapp ? 'https://wa.me/' + SITE.whatsapp : ''
    },
    {
      icon: '🕒',
      title: 'Office Hours',
      value: SITE.officeHours || 'To be confirmed',
      href: ''
    }
  ].filter(detail => detail.value);

  /*
   * Provincial offices. TODO: add each office's confirmed phone/email.
   * Empty contacts fall back to "Contact head office".
   */
  readonly provinces = [
    'Bulawayo',
    'Harare',
    'Manicaland',
    'Mashonaland Central',
    'Mashonaland East',
    'Mashonaland West',
    'Masvingo',
    'Matabeleland North',
    'Matabeleland South',
    'Midlands'
  ].map(name => ({ name, phone: '', email: '' }));

  readonly contactForm = this.fb.nonNullable.group({

    fullName: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100)
      ]
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(254)
      ]
    ],

    phone: [
      '',
      [
        Validators.pattern(/^\+?[0-9\s()-]{7,20}$/)
      ]
    ],

    enquiryType: [
      '',
      Validators.required
    ],

    subject: [
      '',
      [
        Validators.required,
        Validators.maxLength(150)
      ]
    ],

    message: [
      '',
      [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(2000)
      ]
    ],

    consent: [
      false,
      Validators.requiredTrue
    ]

  });

  isInvalid(
    field: keyof typeof this.contactForm.controls
  ): boolean {

    const control = this.contactForm.controls[field];

    return control.invalid &&
      (control.dirty || control.touched);
  }

  async submitForm(): Promise<void> {

    this.statusMessage.set('');
    this.mailtoLink.set('');

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const enquiry = this.contactForm.getRawValue();

    this.sending.set(true);
    const result = await this.forms.send('contact', enquiry);
    this.sending.set(false);

    if (result === 'sent') {
      this.statusKind.set('success');
      this.statusMessage.set(
        'Thank you, ' + enquiry.fullName.split(' ')[0] +
        '. Your message has been sent and our team will respond soon.'
      );
      this.contactForm.reset();
      return;
    }

    if (SITE.email) {
      const body =
        enquiry.message + '\n\n' +
        enquiry.fullName + '\n' + enquiry.email +
        (enquiry.phone ? '\n' + enquiry.phone : '');

      this.mailtoLink.set(
        'mailto:' + SITE.email +
        '?subject=' + encodeURIComponent('[' + enquiry.enquiryType + '] ' + enquiry.subject) +
        '&body=' + encodeURIComponent(body)
      );
    }

    this.statusKind.set(result === 'error' ? 'error' : 'info');
    this.statusMessage.set(
      (result === 'error'
        ? 'We could not send your message just now. '
        : 'Online messaging is not available yet. ') +
      'Please ' + this.forms.fallbackContact() + '.'
    );
  }
}
