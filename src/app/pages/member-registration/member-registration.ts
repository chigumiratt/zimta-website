
import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  MembershipApplication
} from '../../models/membership-application';
import { FormSubmit } from '../../core/form-submit';

@Component({
  selector: 'app-member-registration',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './member-registration.html',
  styleUrl: './member-registration.scss'
})
export class MemberRegistration {

  private readonly fb = inject(FormBuilder);
  private readonly forms = inject(FormSubmit);

  readonly currentStep = signal(0);
  readonly statusMessage = signal('');
  readonly statusKind = signal<'success' | 'info' | 'error'>('info');
  readonly submitting = signal(false);
  readonly submitted = signal(false);

  readonly steps = [
    'Personal Information',
    'Contact Information',
    'Employment Details',
    'Membership Information',
    'Review & Declaration'
  ];

  readonly progress = computed(() =>
    ((this.currentStep() + 1) / this.steps.length) * 100
  );

  readonly provinces = [
    'Harare',
    'Bulawayo',
    'Manicaland',
    'Mashonaland Central',
    'Mashonaland East',
    'Mashonaland West',
    'Masvingo',
    'Matabeleland North',
    'Matabeleland South',
    'Midlands'
  ];

  readonly employmentStatuses = [
    'Permanent',
    'Temporary',
    'Contract',
    'Retired',
    'Other'
  ];

  readonly applicationTypes = [
    'New Membership',
    'Rejoining'
  ];

  readonly registrationForm = this.fb.nonNullable.group({

    personal: this.fb.nonNullable.group({

      firstName: [
        '',
        [Validators.required, Validators.maxLength(80)]
      ],

      lastName: [
        '',
        [Validators.required, Validators.maxLength(80)]
      ],

      dateOfBirth: [
        '',
        Validators.required
      ],

      gender: ['']

    }),

    contact: this.fb.nonNullable.group({

      email: [
        '',
        [Validators.required, Validators.email]
      ],

      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\+?[0-9\s()-]{7,20}$/)
        ]
      ],

      address: ['']

    }),

    employment: this.fb.nonNullable.group({

      province: ['', Validators.required],

      district: ['', Validators.required],

      schoolName: ['', Validators.required],

      employmentStatus: ['', Validators.required],

      position: ['', Validators.required]

    }),

    membership: this.fb.nonNullable.group({

      applicationType: ['', Validators.required],

      previousMembershipNumber: ['']

    }),

    declaration: this.fb.nonNullable.group({

      informationAccurate: [
        false,
        Validators.requiredTrue
      ],

      consent: [
        false,
        Validators.requiredTrue
      ]

    })

  });

  private readonly stepGroups = [
    this.registrationForm.controls.personal,
    this.registrationForm.controls.contact,
    this.registrationForm.controls.employment,
    this.registrationForm.controls.membership,
    this.registrationForm.controls.declaration
  ];

  nextStep(): void {

    const group = this.stepGroups[this.currentStep()];

    if (group.invalid) {
      group.markAllAsTouched();
      return;
    }

    if (this.currentStep() < this.steps.length - 1) {
      this.currentStep.update(step => step + 1);
    }
  }

  previousStep(): void {

    this.statusMessage.set('');

    if (this.currentStep() > 0) {
      this.currentStep.update(step => step - 1);
    }
  }

  goToStep(index: number): void {

    if (index >= 0 && index < this.currentStep()) {
      this.statusMessage.set('');
      this.currentStep.set(index);
    }
  }

  isInvalid(group: string, field: string): boolean {

    const control = this.registrationForm.get(
      `${group}.${field}`
    );

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);
  }

  async submitApplication(): Promise<void> {

    if (this.submitting() || this.submitted()) {
      return;
    }

    if (this.currentStep() !== this.steps.length - 1) {
      this.nextStep();
      return;
    }

    this.registrationForm.markAllAsTouched();

    if (this.registrationForm.invalid) {

      const invalidStep = this.stepGroups.findIndex(
        group => group.invalid
      );

      if (invalidStep !== -1) {
        this.currentStep.set(invalidStep);
      }

      return;
    }

    const application: MembershipApplication =
      this.registrationForm.getRawValue();

    // Endpoint is configured in core/site-info.ts (SITE.forms.membership),
    // e.g. the future POST /api/v1/membership/applications.
    this.submitting.set(true);
    const result = await this.forms.send('membership', application);
    this.submitting.set(false);

    if (result === 'sent') {
      this.submitted.set(true);
      this.statusKind.set('success');
      this.statusMessage.set(
        'Thank you! Your application has been received. ' +
        'Our membership team will contact you once it has been reviewed.'
      );
      return;
    }

    this.statusKind.set(result === 'error' ? 'error' : 'info');
    this.statusMessage.set(
      (result === 'error'
        ? 'We could not submit your application just now. '
        : 'Your details are complete, but online submission is not available yet. ') +
      'To finish joining, please ' + this.forms.fallbackContact() +
      '. You can also download a paper form from our Resources page.'
    );
  }
}
