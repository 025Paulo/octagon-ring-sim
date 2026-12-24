import { Component, inject } from '@angular/core';
import { FightSessionStore } from '../../core/services/fight-session.store';

@Component({
  selector: 'app-fight-result',
  standalone: true,
  templateUrl: './fight-result.html',
})
export class FightResultComponent {
  readonly store = inject(FightSessionStore);
  readonly judges = [1, 2, 3];

  revenge() {
    this.store.resetFight();
    this.store.stage.set('plan');
  }
}