import { describe, expect, it } from 'vitest';
import {
  advanceFight, defaultPlan, fighters, freshStats, roundDelta, roundScore, standing,
  type FightStats, type Plan, type Rng, type Rules,
} from './fight.engine';

// gerador com semente: a mesma semente repete a mesma luta
function seeded(seed: number): Rng {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulate(a: number, b: number, rng: Rng, rules: Rules = 'MMA', plans?: [Plan, Plan]) {
  const focus = rules === 'Boxe' ? 'Cabeça' : 'Trocação';
  const p: [Plan, Plan] = plans ?? [{ ...defaultPlan, focus }, { ...defaultPlan, focus }];
  let stats: [FightStats, FightStats] = [freshStats(), freshStats()];
  const total = [0, 0];
  for (let round = 0; round < 3; round++) {
    const start = stats;
    let state = standing();
    for (let i = 0; i < (rules === 'MMA' ? 59 : 35); i++) {
      const next = advanceFight(stats, [fighters[a]!, fighters[b]!], p, rules, state, rng);
      stats = next.stats;
      state = next.state;
      if (next.finish) return { winner: next.finish.winner, method: next.finish.method as string };
    }
    const score = roundScore(roundDelta(stats[0], start[0]), roundDelta(stats[1], start[1]));
    total[0]! += score[0];
    total[1]! += score[1];
    stats = [
      { ...stats[0], stamina: Math.min(100, stats[0].stamina + 12) },
      { ...stats[1], stamina: Math.min(100, stats[1].stamina + 12) },
    ];
  }
  const winner = total[0] === total[1] ? null : total[0]! > total[1]! ? 0 : 1;
  return { winner, method: 'Decisão' };
}

describe('fight engine', () => {
  it('repete a luta com a mesma semente', () => {
    expect(simulate(0, 1, seeded(7))).toEqual(simulate(0, 1, seeded(7)));
  });

  it('não favorece um canto em lutadores iguais', () => {
    const rng = seeded(1);
    let a = 0;
    let b = 0;
    for (let i = 0; i < 2000; i++) {
      const { winner } = simulate(4, 4, rng);
      if (winner === 0) a++;
      if (winner === 1) b++;
    }
    expect(Math.abs(a - b) / (a + b)).toBeLessThan(0.08);
  });

  it('respeita as regras do boxe', () => {
    const rng = seeded(3);
    for (let i = 0; i < 200; i++) expect(simulate(0, 1, rng, 'Boxe').method).not.toBe('Finalização');
  });
});
