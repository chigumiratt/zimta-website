
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  currentYear = new Date().getFullYear();

  quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About ZIMTA', path: '/about' },
    { label: 'Leadership', path: '/leadership' },
    { label: 'Membership', path: '/membership' },
    { label: 'News & Events', path: '/news' },
    { label: 'Contact Us', path: '/contact' }
  ];

  services = [
    'Legal Support',
    'Welfare Programmes',
    'Professional Development',
    'Teacher Advocacy'
  ];
}
