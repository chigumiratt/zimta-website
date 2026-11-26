import { Component } from '@angular/core';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Optional photo path; initials are shown when empty. */
  photo: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class Testimonials {
  /*
   * PLACEHOLDER QUOTES — replace with real, approved quotes from members
   * (with their written consent) before launch.
   */
  readonly testimonials: Testimonial[] = [
    {
      quote: 'When I faced a disciplinary hearing, ZIMTA stood with me from the first meeting to the final outcome. I never felt alone.',
      name: 'Member name',
      role: 'Secondary School Teacher, Masvingo Province',
      photo: ''
    },
    {
      quote: 'The professional development workshops gave me practical ideas I used in my classroom the very next week.',
      name: 'Member name',
      role: 'Primary School Teacher, Harare Metropolitan',
      photo: ''
    },
    {
      quote: 'Being part of ZIMTA means my concerns as a rural teacher are heard at national level.',
      name: 'Member name',
      role: 'Head Teacher, Matabeleland North',
      photo: ''
    }
  ];

  initials(name: string): string {
    return name
      .split(/\s+/)
      .map(part => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
