
import { Component } from '@angular/core';

import { Hero } from '../../components/hero/hero';
import { Services } from '../../components/services/services';
import { About } from '../../components/about/about';
import { NewsComponent as News } from '../../components/news/news';
import { MembershipCta } from
  '../../components/membership-cta/membership-cta';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    Services,
    About,
    News,
    MembershipCta
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}
