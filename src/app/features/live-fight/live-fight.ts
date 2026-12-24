import { Component, computed, inject } from '@angular/core';
import { FightSessionStore } from '../../core/services/fight-session.store';

@Component({
  selector: 'app-live-fight',
  standalone: true,
  templateUrl: './live-fight.html',
})
export class LiveFightComponent {
  readonly store = inject(FightSessionStore);
  readonly speeds: Array<1 | 2 | 4> = [1, 2, 4];

  readonly damageRegions = computed(() =>
    this.store.rules() === 'Boxe'
      ? ['Cabeça', 'Corpo']
      : ['Cabeça', 'Corpo', 'Pernas'],
  );

  readonly momentumPercent = computed(() => {
    const [a, b] = this.store.stats();
    const diff = (a?.strikes ?? 0) - (b?.strikes ?? 0);
    return Math.min(80, Math.max(20, 50 + diff * 2));
  });

  readonly momentumLabel = computed(() => {
    const [a, b] = this.store.stats();
    const pair = this.store.pair();
    if ((a?.strikes ?? 0) === (b?.strikes ?? 0)) return 'Luta equilibrada';
    return (a?.strikes ?? 0) > (b?.strikes ?? 0)
      ? `${pair[0].name} em vantagem`
      : `${pair[1].name} em vantagem`;
  });

  barColor(value: number): string {
    if (value > 60) return 'health';
    if (value > 30) return 'warning';
    return 'critical';
  }

  round(value: number): number {
    return Math.round(value);
  }
}