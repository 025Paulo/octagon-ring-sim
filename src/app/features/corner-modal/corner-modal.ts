import { Component, HostListener, inject } from '@angular/core';
import { FightSessionStore } from '../../core/services/fight-session.store';
import type { Plan } from '../../core/engine/fight.engine';

@Component({
  selector: 'app-corner-modal',
  standalone: true,
  templateUrl: './corner-modal.html',
})
export class CornerModalComponent {
  readonly store = inject(FightSessionStore);
  readonly paces: Array<Plan['pace']> = ['Baixo', 'Médio', 'Alto'];
  readonly stances: Array<Plan['stance']> = ['Pressão', 'Contra-ataque', 'Defensivo'];

  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: Event) {
    if (this.store.cornerBreak()) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  focusOptions(): string[] {
    return this.store.rules() === 'Boxe'
      ? ['Cabeça', 'Corpo', 'Volume']
      : ['Trocação', 'Queda', 'Finalização', 'Controle'];
  }

  staminaDelta(corner: 0 | 1): number {
    const start = this.store.roundStart()[corner]?.stamina ?? 100;
    const current = this.store.stats()[corner]?.stamina ?? 100;
    return Math.max(0, Math.round(start - current));
  }
}