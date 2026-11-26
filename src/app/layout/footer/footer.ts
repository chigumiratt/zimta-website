
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Newsletter } from '../../components/newsletter/newsletter';
import { MAP_LINK_URL, SITE, activeSocialLinks } from '../../core/site-info';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, Newsletter],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  readonly currentYear = new Date().getFullYear();
  readonly site = SITE;
  readonly social = activeSocialLinks();
  readonly mapLink = MAP_LINK_URL;

  readonly quickLinks = [
    { label: 'About ZIMTA', path: '/about' },
    { label: 'Leadership', path: '/leadership' },
    { label: 'Membership', path: '/membership' },
    { label: 'News', path: '/news' },
    { label: 'Events', path: '/events' },
    { label: 'Contact Us', path: '/contact' }
  ];

  readonly memberLinks = [
    { label: 'Join ZIMTA', path: '/membership/register' },
    { label: 'Member Services', path: '/services' },
    { label: 'Resources & Downloads', path: '/resources' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Member Portal', path: '/login' }
  ];
}
