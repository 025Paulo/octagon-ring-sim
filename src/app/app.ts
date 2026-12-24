import { Component, computed, inject } from '@angular/core';
import { FightSessionStore } from './core/services/fight-session.store';
import type { Plan, Rules } from './core/engine/fight.engine';
import { DraftComponent } from './features/draft/draft';
import { LiveFightComponent } from './features/live-fight/live-fight';
import { CornerModalComponent } from './features/corner-modal/corner-modal';
import { FightResultComponent } from './features/fight-result/fight-result';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    DraftComponent,
    LiveFightComponent,
    CornerModalComponent,
    FightResultComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly store = inject(FightSessionStore);

  readonly rulesList: Rules[] = ['MMA', 'Boxe'];
  readonly paces: Array<Plan['pace']> = ['Baixo', 'Médio', 'Alto'];
  readonly stances: Array<Plan['stance']> = ['Pressão', 'Contra-ataque', 'Defensivo'];

  readonly steps = [
    { id: 'draft', name: 'Draft & Scouting' },
    { id: 'plan', name: 'GamePlan' },
    { id: 'live', name: 'Live Fight' },
    { id: 'result', name: 'Resultado' },
  ] as const;

  readonly stepIndex = computed(() =>
    this.steps.findIndex((s) => s.id === this.store.stage()),
  );

  readonly focusList = computed(() =>
    this.store.rules() === 'Boxe'
      ? ['Cabeça', 'Corpo', 'Volume']
      : ['Trocação', 'Queda', 'Finalização', 'Controle'],
  );
}