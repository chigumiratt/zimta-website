
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Leader {
  id: number;
  name: string;
  position: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-leadership-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './leadership-page.html',
  styleUrl: './leadership-page.scss'
})
export class LeadershipPage {

  // Replace these placeholders with approved
  // current leadership information.
  leaders: Leader[] = [
    {
      id: 1,
      name: 'To Be Confirmed',
      position: 'To Be Confirmed',
      image: '/images/leadership/placeholder.jpg',
      description: 'National leadership and representation.'
    },
    {
      id: 2,
      name: 'To Be Confirmed',
      position: 'To Be Confirmed',
      image: '/images/leadership/placeholder.jpg',
      description: 'Coordination of association administration.'
    },
    {
      id: 3,
      name: 'To Be Confirmed',
      position: 'To Be Confirmed',
      image: '/images/leadership/placeholder.jpg',
      description: 'Financial oversight and accountability.'
    }
  ];

  structures = [
    {
      number: '01',
      title: 'National Structures',
      description:
        'Responsible for national policy direction, representation and governance.'
    },
    {
      number: '02',
      title: 'Provincial Structures',
      description:
        'Support coordination, representation and engagement at provincial level.'
    },
    {
      number: '03',
      title: 'Local Structures',
      description:
        'Facilitate communication and representation within local membership structures.'
    }
  ];
}
