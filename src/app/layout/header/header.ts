
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  menuOpen = signal(false);

  links = [
    { label: 'Home', path: '/' },
    { label: 'About ZIMTA', path: '/about' },
    { label: 'Leadership', path: '/leadership' },
    { label: 'Membership', path: '/membership' },
    { label: 'Member Services', path: '/services' },
    { label: 'News & Events', path: '/news' },
    { label: 'Contact Us', path: '/contact' }
  ];

  toggleMenu() {
    this.menuOpen.update(open => !open);
  }
}
