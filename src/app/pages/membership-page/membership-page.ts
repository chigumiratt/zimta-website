
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-membership-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './membership-page.html',
  styleUrl: './membership-page.scss'
})
export class MembershipPage {

  benefits = [
    {
      icon: '⚖️',
      title: 'Legal Representation',
      description:
        'Access guidance and representation on professional and employment-related matters.'
    },
    {
      icon: '❤️',
      title: 'Member Welfare',
      description:
        'Learn about welfare initiatives and programmes designed to support members.'
    },
    {
      icon: '🎓',
      title: 'Professional Development',
      description:
        'Explore opportunities for professional growth, training and development.'
    },
    {
      icon: '📢',
      title: 'Teacher Advocacy',
      description:
        'Be part of a collective voice advocating for educators and quality public education.'
    },
    {
      icon: '🤝',
      title: 'Professional Community',
      description:
        'Connect with educators and participate in professional activities.'
    },
    {
      icon: '📚',
      title: 'Resources & Information',
      description:
        'Stay informed about relevant educational developments, publications and announcements.'
    }
  ];

  
steps = [
  {
    number: '01',
    title: 'Explore Membership',
    description:
      'Discover membership benefits and confirm your eligibility.'
  },
  {
    number: '02',
    title: 'Complete Application',
    description:
      'Provide your personal, contact and employment information.'
  },
  {
    number: '03',
    title: 'Review & Submit',
    description:
      'Review your information and complete the membership declaration.'
  },
  {
    number: '04',
    title: 'Membership Confirmation',
    description:
      'Await verification and confirmation from ZIMTA.'
  }
];

}
