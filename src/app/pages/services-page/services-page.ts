
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface MemberService {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
}

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services-page.html',
  styleUrl: './services-page.scss'
})
export class ServicesPage {

  services: MemberService[] = [
    {
      id: 'legal',
      icon: '⚖️',
      title: 'Legal Support',
      description:
        'Guidance and representation on professional and employment-related matters.',
      features: [
        'Employment-related guidance',
        'Professional representation',
        'Workplace rights awareness'
      ]
    },
    {
      id: 'welfare',
      icon: '❤️',
      title: 'Welfare Programmes',
      description:
        'Initiatives intended to support the wellbeing and welfare of members.',
      features: [
        'Member welfare initiatives',
        'Wellbeing information',
        'Member support programmes'
      ]
    },
    {
      id: 'development',
      icon: '🎓',
      title: 'Professional Development',
      description:
        'Supporting teachers through professional learning and development.',
      features: [
        'Professional learning',
        'Training opportunities',
        'Career development information'
      ]
    },
    {
      id: 'advocacy',
      icon: '📢',
      title: 'Teacher Advocacy',
      description:
        'Representing the collective interests of educators and promoting quality education.',
      features: [
        'Collective representation',
        'Education policy engagement',
        'Teacher interests and rights'
      ]
    },
    {
      id: 'engagement',
      icon: '🤝',
      title: 'Member Engagement',
      description:
        'Encouraging participation, collaboration and communication among members.',
      features: [
        'Member participation',
        'Professional networking',
        'Association activities'
      ]
    },
    {
      id: 'resources',
      icon: '📚',
      title: 'Information & Resources',
      description:
        'Providing access to relevant information and association updates.',
      features: [
        'Association announcements',
        'Educational information',
        'Member communications'
      ]
    }
  ];
}
