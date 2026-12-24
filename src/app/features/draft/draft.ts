import { Component, inject } from '@angular/core';
import { FightSessionStore } from '../../core/services/fight-session.store';
import type { Fighter } from '../../core/engine/fight.engine';

@Component({
  selector: 'app-draft',
  standalone: true,
  templateUrl: './draft.html',
})
export class DraftComponent {
  readonly store = inject(FightSessionStore);
  readonly styles = [
    'Todos os estilos',
    'Striker',
    'Wrestler',
    'Grappler',
    'Pressure Boxer',
    'All-Around',
  ];

  avg(f: Fighter): number {
    return Math.round(f.attrs.reduce((a, b) => a + b, 0) / f.attrs.length);
  }
}