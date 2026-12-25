import { Injectable, computed, effect, signal } from '@angular/core';
import {
  advanceFight,
  defaultPlan,
  fighters,
  freshStats,
  normalizePlan,
  roundDelta,
  standing,
  roundScore,
  type Fighter,
  type FightState,
  type Finish,
  type FightStats,
  type Plan,
  type Rules,
} from '../engine/fight.engine'; // ajuste o path conforme onde você colocar o engine

export type Stage = 'draft' | 'plan' | 'live' | 'result';
export interface FightLog {
  text: string;
  corner: number;
  important: boolean;
  time: string;
  round: number;
}

@Injectable({ providedIn: 'root' })
export class FightSessionStore {
  readonly dark = signal(true);
  readonly rules = signal<Rules>('MMA');
  readonly stage = signal<Stage>('draft');
  readonly selected = signal<[number, number]>([0, 1]);
  readonly activeCorner = signal<0 | 1>(0);
  readonly query = signal('');
  readonly styleFilter = signal('Todos os estilos');
  readonly plans = signal<[Plan, Plan]>([
    { ...defaultPlan },
    { ...defaultPlan, focus: 'Queda' },
  ]);

  readonly stats = signal<[FightStats, FightStats]>([freshStats(), freshStats()]);
  readonly roundStart = signal<[FightStats, FightStats]>([freshStats(), freshStats()]);
  readonly round = signal(1);
  readonly seconds = signal(300);
  readonly running = signal(false);
  readonly speed = signal<1 | 2 | 4>(1);
  readonly tick = signal(0);
  readonly logs = signal<FightLog[]>([]);
  readonly position = signal('Em pé');
  readonly fightState = signal<FightState>(standing());
  readonly finish = signal<Finish | null>(null);
  readonly cornerBreak = signal(false);
  readonly scores = signal<number[][]>([]);
  readonly helpOpen = signal(false);

  private timerId: number | null = null;

  readonly pair = computed<[Fighter, Fighter]>(() => {
    const [a, b] = this.selected();
    return [fighters[a] ?? fighters[0]!, fighters[b] ?? fighters[1] ?? fighters[0]!];
  });

  readonly filteredFighters = computed(() => {
    const q = this.query().trim().toLowerCase();
    const st = this.styleFilter();
    return fighters.filter(
      (f) => f.name.toLowerCase().includes(q) && (st === 'Todos os estilos' || f.style === st),
    );
  });

  readonly totalA = computed(() => this.scores().reduce((sum, s) => sum + (s[0] ?? 0), 0));
  readonly totalB = computed(() => this.scores().reduce((sum, s) => sum + (s[1] ?? 0), 0));
  // interrupção vale mais que os cartões; empate nos pontos é decidido pelos golpes
  readonly winner = computed<0 | 1>(() => {
    const finish = this.finish();
    if (finish) return finish.winner;
    if (this.totalA() !== this.totalB()) return this.totalA() > this.totalB() ? 0 : 1;
    const [a, b] = this.stats();
    return a.strikes >= b.strikes ? 0 : 1;
  });

  readonly method = computed(() => {
    const finish = this.finish();
    if (finish) return `${finish.method} no round ${this.round()}`;
    return this.totalA() === this.totalB() ? 'Desempate por golpes' : 'Decisão por pontos';
  });

  constructor() {
    effect(() => {
      document.documentElement.classList.toggle('dark', this.dark());
    });

    effect((onCleanup) => {
      const canTick = this.stage() === 'live' && this.running() && !this.cornerBreak();
      if (!canTick) {
        this.clearTimer();
        return;
      }

      this.clearTimer();
      this.timerId = window.setInterval(() => this.stepSimulation(), 1000 / this.speed());

      onCleanup(() => this.clearTimer());
    });
  }

  toggleTheme() {
    this.dark.update((v) => !v);
  }

  setRules(nextRules: Rules) {
    this.rules.set(nextRules);
    const [p0, p1] = this.plans();
    this.plans.set([normalizePlan(p0, nextRules), normalizePlan(p1, nextRules)]);
    if (this.stage() === 'live' || this.stage() === 'result') {
      this.goDraft();
    }
  }

  selectFighter(id: number) {
    const corner = this.activeCorner();
    const [a, b] = this.selected();
    if (corner === 0) {
      this.selected.set(b === id ? [id, a] : [id, b]);
    } else {
      this.selected.set(a === id ? [b, id] : [a, id]);
    }
  }

  updatePlan(corner: 0 | 1, patch: Partial<Plan>) {
    const [a, b] = this.plans();
    this.plans.set(corner === 0 ? [{ ...a, ...patch }, b] : [a, { ...b, ...patch }]);
  }

  resetFight() {
    this.stats.set([freshStats(), freshStats()]);
    this.roundStart.set([freshStats(), freshStats()]);
    this.round.set(1);
    this.seconds.set(this.rules() === 'MMA' ? 300 : 180);
    this.tick.set(0);
    this.logs.set([]);
    this.scores.set([]);
    this.position.set('Em pé');
    this.fightState.set(standing());
    this.finish.set(null);
    this.cornerBreak.set(false);
    this.speed.set(1);
    this.running.set(false);
  }

  startFight() {
    this.resetFight();
    this.stage.set('live');
    this.running.set(true);
  }

  goDraft() {
    this.clearTimer();
    this.running.set(false);
    this.cornerBreak.set(false);
    this.stage.set('draft');
  }

  finishRound() {
    this.running.set(false);
    const curStats = this.stats();
    const startStats = this.roundStart();
    const rStats: [FightStats, FightStats] = [
      roundDelta(curStats[0], startStats[0]),
      roundDelta(curStats[1], startStats[1]),
    ];
    this.scores.update((prev) => [...prev, roundScore(rStats[0], rStats[1])]);

    if (this.round() === 3) {
      this.stage.set('result');
    } else {
      this.cornerBreak.set(true);
    }
  }

  nextRound() {
    const cur = this.stats();
    this.roundStart.set([
      { ...cur[0], damage: [...cur[0].damage] },
      { ...cur[1], damage: [...cur[1].damage] },
    ]);
    this.stats.set([
      { ...cur[0], stamina: Math.min(100, cur[0].stamina + 12) },
      { ...cur[1], stamina: Math.min(100, cur[1].stamina + 12) },
    ]);
    this.round.update((r) => r + 1);
    this.fightState.set(standing());
    this.position.set('Em pé');
    this.seconds.set(this.rules() === 'MMA' ? 300 : 180);
    this.cornerBreak.set(false);
    this.running.set(true);
  }

  private stepSimulation() {
    const sec = this.seconds();
    if (sec <= 5) {
      this.seconds.set(0);
      this.finishRound();
      return;
    }

    const nextTick = this.tick() + 1;
    const next = advanceFight(
      this.stats(),
      this.pair(),
      this.plans(),
      this.rules(),
      this.fightState(),
    );

    const nextSec = sec - 5;
    this.stats.set(next.stats);
    this.fightState.set(next.state);
    this.tick.set(nextTick);
    this.seconds.set(nextSec);
    this.position.set(next.event.position);
    this.logs.update((prev) =>
      [
        {
          ...next.event,
          time: this.formatTime(nextSec),
          round: this.round(),
        },
        ...prev,
      ].slice(0, 80),
    );

    if (next.finish) {
      this.finish.set(next.finish);
      this.running.set(false);
      this.stage.set('result');
    }
  }

  formatTime(sec: number): string {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  private clearTimer() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}