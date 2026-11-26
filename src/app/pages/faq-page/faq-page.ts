import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FaqItem {
  q: string;
  a: string;
  link?: { label: string; path: string };
}

interface FaqGroup {
  topic: string;
  items: FaqItem[];
}

/* TODO: have the membership office confirm these answers (especially fees). */
const FAQ: FaqGroup[] = [
  {
    topic: 'Joining ZIMTA',
    items: [
      {
        q: 'Who can become a member?',
        a: 'Membership is open to teachers and education personnel employed in Zimbabwe, including those in public and mission schools. Student teachers can contact us about associate options.',
        link: { label: 'See eligibility', path: '/membership' }
      },
      {
        q: 'How do I join?',
        a: 'Complete the online membership application. It takes about ten minutes and asks for your personal, employment and payment details. Our membership team will contact you once your application has been reviewed.',
        link: { label: 'Start your application', path: '/membership/register' }
      },
      {
        q: 'What documents do I need?',
        a: 'Have your national ID number, your employment (EC) number, and the name and district of your school ready before you start.'
      },
      {
        q: 'Can I move to ZIMTA from another union?',
        a: 'Yes. Complete the ZIMTA application and let us know you are transferring. We will guide you through cancelling your previous deduction so you are not charged twice.'
      }
    ]
  },
  {
    topic: 'Subscriptions & payment',
    items: [
      {
        q: 'How much is the membership subscription?',
        a: 'Subscription rates are set by ZIMTA\'s governing structures and reviewed from time to time. Contact the membership office for the current rate.',
        link: { label: 'Contact us', path: '/contact' }
      },
      {
        q: 'How are subscriptions paid?',
        a: 'Most members pay through a monthly stop-order deduction from their salary, which you authorise on the application form. Contact us if you need another arrangement.'
      },
      {
        q: 'How do I cancel or change my stop order?',
        a: 'Write to the membership office with your name, EC number and the change you need. We will confirm once the payroll update has been processed.'
      }
    ]
  },
  {
    topic: 'Member services',
    items: [
      {
        q: 'What help can I get if I face a disciplinary hearing?',
        a: 'Members can receive advice and representation on employment and disciplinary matters. Contact us as early as possible so we can prepare with you.',
        link: { label: 'Member services', path: '/services' }
      },
      {
        q: 'Does ZIMTA offer professional development?',
        a: 'Yes. ZIMTA runs workshops, training and capacity-building activities for members. Upcoming sessions are listed on our events page.',
        link: { label: 'View events', path: '/events' }
      },
      {
        q: 'When do my benefits start?',
        a: 'Benefits generally begin once your membership is active and your first subscription has been received. The membership office can confirm your status.'
      }
    ]
  }
];

@Component({
  selector: 'app-faq-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faq-page.html',
  styleUrl: './faq-page.scss'
})
export class FaqPage {
  readonly query = signal('');

  readonly groups = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return FAQ;

    return FAQ
      .map(group => ({
        ...group,
        items: group.items.filter(item =>
          (item.q + ' ' + item.a).toLowerCase().includes(q)
        )
      }))
      .filter(group => group.items.length > 0);
  });

  onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
