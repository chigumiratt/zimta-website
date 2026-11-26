
import { Routes } from '@angular/router';

/*
 * `data.description` feeds the page's meta description and social
 * preview text (see core/seo.ts).
 */
export const routes: Routes = [
  {
    path: '',
    title: "ZIMTA | Zimbabwe Teachers' Association",
    data: {
      description:
        "The Zimbabwe Teachers' Association supports educators, protects their interests " +
        'and promotes quality public education across Zimbabwe. Join ZIMTA today.'
    },
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'about',
    title: 'About ZIMTA | Our History, Vision & Mission',
    data: {
      description:
        'Discover the history, vision, mission and values of ZIMTA, a trusted voice for ' +
        "Zimbabwe's teachers since 1942."
    },
    loadComponent: () =>
      import('./pages/about-page/about-page').then(m => m.AboutPage)
  },
  {
    path: 'membership',
    title: 'Membership | ZIMTA',
    data: {
      description:
        'Learn about the benefits of ZIMTA membership, who can join and how to become a member.'
    },
    loadComponent: () =>
      import('./pages/membership-page/membership-page').then(m => m.MembershipPage)
  },
  {
    path: 'membership/register',
    title: 'Membership Registration | ZIMTA',
    data: {
      description: 'Apply for ZIMTA membership online in a few simple steps.'
    },
    loadComponent: () =>
      import('./pages/member-registration/member-registration')
        .then(m => m.MemberRegistration)
  },
  {
    path: 'services',
    title: 'Member Services | ZIMTA',
    data: {
      description:
        'Legal support, welfare programmes, professional development and advocacy for ZIMTA members.'
    },
    loadComponent: () =>
      import('./pages/services-page/services-page').then(m => m.ServicesPage)
  },
  {
    path: 'leadership',
    title: 'Leadership | ZIMTA',
    data: {
      description: "Meet the leaders guiding the Zimbabwe Teachers' Association."
    },
    loadComponent: () =>
      import('./pages/leadership-page/leadership-page').then(m => m.LeadershipPage)
  },
  {
    path: 'news',
    title: 'News | ZIMTA',
    data: {
      description: 'The latest news, announcements and education updates from ZIMTA.'
    },
    loadComponent: () =>
      import('./pages/news-page/news-page').then(m => m.NewsPage)
  },
  {
    path: 'news/:id',
    title: 'News | ZIMTA',
    loadComponent: () =>
      import('./pages/news-detail/news-detail').then(m => m.NewsDetail)
  },
  {
    path: 'events',
    title: 'Events & Workshops | ZIMTA',
    data: {
      description:
        'Upcoming ZIMTA workshops, meetings and professional development events for educators.'
    },
    loadComponent: () =>
      import('./pages/events-page/events-page').then(m => m.EventsPage)
  },
  {
    path: 'resources',
    title: 'Resources & Downloads | ZIMTA',
    data: {
      description:
        'Download the ZIMTA constitution, membership forms, circulars and other member resources.'
    },
    loadComponent: () =>
      import('./pages/resources-page/resources-page').then(m => m.ResourcesPage)
  },
  {
    path: 'faq',
    title: 'Frequently Asked Questions | ZIMTA',
    data: {
      description:
        'Answers to common questions about joining ZIMTA, subscriptions, stop orders and member support.'
    },
    loadComponent: () =>
      import('./pages/faq-page/faq-page').then(m => m.FaqPage)
  },
  {
    path: 'contact',
    title: 'Contact Us | ZIMTA',
    data: {
      description:
        'Get in touch with ZIMTA head office or your provincial office for membership and member support.'
    },
    loadComponent: () =>
      import('./pages/contact-page/contact-page').then(m => m.ContactPage)
  },
  {
    path: 'login',
    title: 'Member Portal | ZIMTA',
    data: {
      description: 'The ZIMTA member portal is coming soon.'
    },
    loadComponent: () =>
      import('./pages/member-login/member-login').then(m => m.MemberLogin)
  },
  {
    path: 'privacy',
    title: 'Privacy Policy | ZIMTA',
    data: { doc: 'privacy', description: 'How ZIMTA collects, uses and protects your personal information.' },
    loadComponent: () =>
      import('./pages/legal/legal-page').then(m => m.LegalPage)
  },
  {
    path: 'terms',
    title: 'Terms of Use | ZIMTA',
    data: { doc: 'terms', description: 'The terms that apply to using the ZIMTA website.' },
    loadComponent: () =>
      import('./pages/legal/legal-page').then(m => m.LegalPage)
  },
  {
    path: '**',
    title: 'Page Not Found | ZIMTA',
    data: { description: 'The page you were looking for could not be found.' },
    loadComponent: () =>
      import('./pages/not-found/not-found').then(m => m.NotFound)
  }
];
