import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Events } from '../../services/events';

@Component({
  selector: 'app-events-page',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './events-page.html',
  styleUrl: './events-page.scss'
})
export class EventsPage {
  protected readonly events = inject(Events);

  readonly upcoming = this.events.upcoming();
  readonly past = this.events.past();
}
