import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services {
  services = [
    {
      icon: '👥',
      title: 'Membership',
      description: 'Join a strong, united teachers’ community.'
    },
    {
      icon: '⚖️',
      title: 'Legal Support',
      description: 'Professional representation and legal advice.'
    },
    {
      icon: '❤️',
      title: 'Welfare Programmes',
      description: 'Supporting the welfare of our members.'
    },
    {
      icon: '🎓',
      title: 'Professional Development',
      description: 'Training, workshops and capacity building.'
    },
    {
      icon: '📢',
      title: 'Advocacy',
      description: 'Championing teachers’ rights and quality education.'
    }
  ];
}