
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss'
})
export class AboutPage {

  values = [
    {
      icon: '🏅',
      title: 'Professionalism',
      description:
        'Promoting excellence, integrity and high standards in the teaching profession.'
    },
    {
      icon: '🤝',
      title: 'Membership Focus',
      description:
        'Putting the needs, interests and welfare of our members at the centre of our work.'
    },
    {
      icon: '⚖️',
      title: 'Accountability',
      description:
        'Encouraging transparency, responsibility and ethical leadership.'
    },
    {
      icon: '🌍',
      title: 'Diversity',
      description:
        'Respecting inclusion, equal opportunities and different perspectives.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description:
        'Embracing new ideas and solutions to improve education and member services.'
    }
  ];

  structures = [
    {
      title: 'National Leadership',
      description:
        'Provides strategic direction, governance and national representation.'
    },
    {
      title: 'Provincial Structures',
      description:
        'Coordinates activities and represents members at provincial level.'
    },
    {
      title: 'Branch Representation',
      description:
        'Supports member engagement and representation at local level.'
    }
  ];
}
