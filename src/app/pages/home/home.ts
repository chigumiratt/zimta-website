
import { Component } from '@angular/core';

import { Hero } from '../../components/hero/hero';
import { Services } from '../../components/services/services';
import { ImpactStats } from '../../components/impact-stats/impact-stats';
import { About } from '../../components/about/about';
import { Testimonials } from '../../components/testimonials/testimonials';
import { NewsComponent as News } from '../../components/news/news';
import { Affiliations } from '../../components/affiliations/affiliations';
import { MembershipCta } from
  '../../components/membership-cta/membership-cta';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    Services,
    ImpactStats,
    About,
    Testimonials,
    News,
    Affiliations,
    MembershipCta
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}
