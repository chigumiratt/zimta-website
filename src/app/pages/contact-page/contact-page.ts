
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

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

  readonly contactDetails = [
    {
      icon: '📍',
      title: 'Head Office',
      value: 'Harare, Zimbabwe'
    },
    {
      icon: '📞',
      title: 'Telephone',
      value: 'To be confirmed'
    },
    {
      icon: '✉️',
      title: 'Email Address',
      value: 'To be confirmed'
    },
    {
      icon: '🕒',
      title: 'Office Hours',
      value: 'To be confirmed'
    }
  ];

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

  submitForm(): void {

    this.statusMessage.set('');

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    // Future Spring Boot API integration.
    // POST /api/v1/enquiries

    this.statusMessage.set(
      'Form validation successful. ' +
      'Online enquiry submission is not yet available.'
    );
  }
}
