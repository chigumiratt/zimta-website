import { Injectable } from '@angular/core';

export interface ZimtaEvent {
  id: number;
  title: string;
  summary: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  time: string;
  venue: string;
  category: 'Workshop' | 'Meeting' | 'Conference' | 'Webinar';
  /** Optional link for registration or more details */
  link?: string;
}

/*
 * SAMPLE LISTINGS — replace with confirmed events before launch.
 * Past events drop off the "Upcoming" list automatically.
 */
const EVENTS: ZimtaEvent[] = [
  {
    id: 1,
    title: 'Professional Development Workshop: Learner-Centred Assessment',
    summary: 'A practical, hands-on session on continuous assessment methods for primary and secondary teachers.',
    date: '2027-02-13',
    time: '09:00 – 13:00',
    venue: 'ZIMTA House, Harare',
    category: 'Workshop'
  },
  {
    id: 2,
    title: 'Provincial Members\' Meeting',
    summary: 'An open meeting for members to hear updates and raise issues affecting teachers in the province.',
    date: '2027-03-06',
    time: '10:00 – 12:30',
    venue: 'Venue to be confirmed',
    category: 'Meeting'
  },
  {
    id: 3,
    title: 'Webinar: Know Your Conditions of Service',
    summary: 'An online briefing on teachers\' rights, leave entitlements and grievance procedures.',
    date: '2027-03-20',
    time: '18:00 – 19:00',
    venue: 'Online',
    category: 'Webinar'
  }
];

@Injectable({ providedIn: 'root' })
export class Events {

  upcoming(today = new Date().toISOString().slice(0, 10)): ZimtaEvent[] {
    return EVENTS
      .filter(e => e.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  past(today = new Date().toISOString().slice(0, 10)): ZimtaEvent[] {
    return EVENTS
      .filter(e => e.date < today)
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  /** "Add to Google Calendar" link for an all-day entry on the event date. */
  calendarLink(event: ZimtaEvent): string {
    const start = event.date.replaceAll('-', '');
    const next = new Date(event.date + 'T00:00:00Z');
    next.setUTCDate(next.getUTCDate() + 1);
    const end = next.toISOString().slice(0, 10).replaceAll('-', '');

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: event.title,
      dates: `${start}/${end}`,
      details: `${event.summary}\nTime: ${event.time}`,
      location: event.venue
    });

    return `https://calendar.google.com/calendar/render?${params}`;
  }
}
