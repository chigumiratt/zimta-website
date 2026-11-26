import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ScrollState } from '../../core/scroll-state';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  private readonly scroll = inject(ScrollState);

  /** Background drifts slower than the page for a parallax feel. */
  protected readonly bgShift = computed(() => Math.min(this.scroll.y(), 700) * 0.35);

  /** Content eases up and fades as the hero scrolls away. */
  protected readonly contentFade = computed(() => Math.max(0, 1 - this.scroll.y() / 520));
}
