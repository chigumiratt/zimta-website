
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-membership-cta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './membership-cta.html',
  styleUrl: './membership-cta.scss'
})
export class MembershipCta {}
