import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Resource {
  title: string;
  description: string;
  category: string;
  format: string;
  /** Path under /public, e.g. '/documents/constitution.pdf'. Empty = not yet published. */
  file: string;
  size?: string;
}

/*
 * Add PDFs to public/documents/ and set `file` (and `size`) for each.
 * Items without a file show as "Available soon" rather than a broken link.
 */
const RESOURCES: Resource[] = [
  {
    title: 'ZIMTA Constitution',
    description: 'The founding document setting out ZIMTA\'s objectives, structures and member rights.',
    category: 'Governance',
    format: 'PDF',
    file: ''
  },
  {
    title: 'Membership Application Form',
    description: 'Printable form for members who prefer to apply on paper or at a district office.',
    category: 'Membership',
    format: 'PDF',
    file: ''
  },
  {
    title: 'Stop-Order Authorisation Form',
    description: 'Authorise monthly subscription deductions from your salary.',
    category: 'Membership',
    format: 'PDF',
    file: ''
  },
  {
    title: 'Current Salary Schedules',
    description: 'Published civil service salary scales for teaching and education grades.',
    category: 'Conditions of Service',
    format: 'PDF',
    file: ''
  },
  {
    title: 'Member Circulars',
    description: 'Official notices and updates issued to members.',
    category: 'Circulars',
    format: 'PDF',
    file: ''
  },
  {
    title: 'Annual Report',
    description: 'A summary of ZIMTA\'s activities, finances and achievements over the year.',
    category: 'Governance',
    format: 'PDF',
    file: ''
  }
];

@Component({
  selector: 'app-resources-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './resources-page.html',
  styleUrl: './resources-page.scss'
})
export class ResourcesPage {
  readonly categories = ['All', ...new Set(RESOURCES.map(r => r.category))];
  readonly selected = signal('All');

  readonly resources = computed(() =>
    this.selected() === 'All'
      ? RESOURCES
      : RESOURCES.filter(r => r.category === this.selected())
  );
}
