
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home | ZIMTA',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'about',
    title: 'About ZIMTA',
    loadComponent: () =>
      import('./pages/about-page/about-page')
        .then(m => m.AboutPage)
  },
  {
  path: 'membership',
  title: 'Membership | ZIMTA',
  loadComponent: () =>
    import('./pages/membership-page/membership-page')
      .then(m => m.MembershipPage)
},
{
  path: 'services',
  title: 'Member Services | ZIMTA',
  loadComponent: () =>
    import('./pages/services-page/services-page')
      .then(m => m.ServicesPage)
},
{
  path: 'leadership',
  title: 'Leadership | ZIMTA',
  loadComponent: () =>
    import('./pages/leadership-page/leadership-page')
      .then(m => m.LeadershipPage)
},

{
  path: 'news',
  title: 'News & Events | ZIMTA',
  loadComponent: () =>
    import('./pages/news-page/news-page')
      .then(m => m.NewsPage)
},
{
  path: 'news/:id',
  title: 'News Article | ZIMTA',
  loadComponent: () =>
    import('./pages/news-detail/news-detail')
      .then(m => m.NewsDetail)
},
{
  path: 'contact',
  title: 'Contact Us | ZIMTA',
  loadComponent: () =>
    import('./pages/contact-page/contact-page')
      .then(m => m.ContactPage)
},
{
  path: 'membership/register',
  title: 'Membership Registration | ZIMTA',
  loadComponent: () =>
    import('./pages/member-registration/member-registration')
      .then(m => m.MemberRegistration)
},
{
  path: 'membership/register',
  title: 'Membership Registration | ZIMTA',
  loadComponent: () =>
    import('./pages/member-registration/member-registration')
      .then(m => m.MemberRegistration)
},

  {
    path: '**',
    redirectTo: ''
  }
];
