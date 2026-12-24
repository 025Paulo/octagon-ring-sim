export type Rules = 'MMA' | 'Boxe';

export interface Fighter {
  id: number;
  name: string;
  nickname: string;
  initials: string;
  flag: string;
  country: string;
  age: number;
  style: string;
  record: string;
  height: string;
  weight: string;
  traits: string[];
  attrs: number[];
}

export interface Plan {
  pace: 'Baixo' | 'Médio' | 'Alto';
  focus: string;
  stance: 'Pressão' | 'Contra-ataque' | 'Defensivo';
}

export interface FightStats {
  stamina: number;
  damage: number[]; // [Cabeça, Corpo, Pernas]
  strikes: number;
  takedowns: number;
}

export interface FightEvent {
  text: string;
  corner: number;
  important: boolean;
  position: string;
}

export const defaultPlan: Plan = {
  pace: 'Médio',
  focus: 'Trocação',
  stance: 'Pressão',
};

export const attributes = [
  'Striking',
  'Potência',
  'Defesa em pé',
  'Wrestling',
  'Grappling',
  'Defesa de quedas',
  'Cardio',
];

export const fighters: Fighter[] = [
  {
    id: 0,
    name: 'Rafael Mendes',
    nickname: 'Furacão',
    initials: 'RM',
    flag: '🇧🇷',
    country: 'Brasil',
    age: 27,
    style: 'Striker',
    record: '16-2-0',
    height: '1,80 m',
    weight: '77 kg',
    traits: ['Pressão alta', 'Mão pesada'],
    attrs: [88, 86, 80, 72, 70, 76, 84],
  },
  {
    id: 1,
    name: 'Mateusz Kowalski',
    nickname: 'Anvil',
    initials: 'MK',
    flag: '🇵🇱',
    country: 'Polônia',
    age: 29,
    style: 'Wrestler',
    record: '14-3-0',
    height: '1,78 m',
    weight: '77 kg',
    traits: ['Controle', 'Cardio de aço'],
    attrs: [77, 81, 78, 90, 86, 85, 89],
  },
  {
    id: 2,
    name: 'Devon Brooks',
    nickname: 'Silk',
    initials: 'DB',
    flag: '🇺🇸',
    country: 'EUA',
    age: 26,
    style: 'Pressure Boxer',
    record: '12-1-0',
    height: '1,79 m',
    weight: '77 kg',
    traits: ['Volume', 'Combinações'],
    attrs: [91, 82, 85, 62, 60, 72, 85],
  },
  {
    id: 3,
    name: 'Kenji Takahashi',
    nickname: 'Viper',
    initials: 'KT',
    flag: '🇯🇵',
    country: 'Japão',
    age: 28,
    style: 'Grappler',
    record: '15-2-1',
    height: '1,77 m',
    weight: '77 kg',
    traits: ['Finalizador', 'Transição'],
    attrs: [75, 73, 79, 84, 93, 82, 83],
  },
  {
    id: 4,
    name: 'Tariq Mansour',
    nickname: 'Oasis',
    initials: 'TM',
    flag: '🇲🇦',
    country: 'Marrocos',
    age: 25,
    style: 'All-Around',
    record: '11-1-0',
    height: '1,82 m',
    weight: '77 kg',
    traits: ['Versátil', 'Leitura'],
    attrs: [84, 82, 83, 81, 80, 82, 84],
  },
  {
    id: 5,
    name: 'Caleb Vance',
    nickname: 'Ironclad',
    initials: 'CV',
    flag: '🇨🇦',
    country: 'Canadá',
    age: 30,
    style: 'Wrestler',
    record: '17-5-0',
    height: '1,76 m',
    weight: '77 kg',
    traits: ['Clinch', 'Queixo duro'],
    attrs: [74, 84, 75, 88, 82, 80, 81],
  },
  {
    id: 6,
    name: 'Thiago Nogueira',
    nickname: 'Lâmina',
    initials: 'TN',
    flag: '🇧🇷',
    country: 'Brasil',
    age: 24,
    style: 'Striker',
    record: '9-0-0',
    height: '1,83 m',
    weight: '77 kg',
    traits: ['Contra-golpe', 'Precisão'],
    attrs: [89, 85, 84, 65, 66, 74, 82],
  },
  {
    id: 7,
    name: 'Samir Haddad',
    nickname: 'Nomad',
    initials: 'SH',
    flag: '🇫🇷',
    country: 'França',
    age: 28,
    style: 'Grappler',
    record: '13-3-0',
    height: '1,80 m',
    weight: '77 kg',
    traits: ['Pressão no solo', 'Resistência'],
    attrs: [78, 76, 80, 85, 90, 84, 86],
  },
];

export const freshStats = (): FightStats => ({
  stamina: 100,
  damage: [0, 0, 0],
  strikes: 0,
  takedowns: 0,
});

export function focusOptions(rules: Rules): string[] {
  return rules === 'Boxe'
    ? ['Cabeça', 'Corpo', 'Volume']
    : ['Trocação', 'Queda', 'Finalização', 'Controle'];
}

export function normalizePlan(plan: Plan, rules: Rules): Plan {
  const valid = focusOptions(rules);
  return valid.includes(plan.focus) ? plan : { ...plan, focus: valid[0]! };
}

export function roundScore(a: FightStats, b: FightStats): [number, number] {
  const scoreA = a.strikes + a.takedowns * 3 - (a.damage[0] ?? 0) * 0.1;
  const scoreB = b.strikes + b.takedowns * 3 - (b.damage[0] ?? 0) * 0.1;
  if (Math.abs(scoreA - scoreB) < 2) return [10, 10];
  return scoreA > scoreB ? [10, 9] : [9, 10];
}

export function advanceFight(
  stats: [FightStats, FightStats] | FightStats[],
  pair: [Fighter, Fighter] | Fighter[],
  plans: [Plan, Plan] | Plan[],
  rules: Rules,
  tick: number,
): { stats: [FightStats, FightStats]; event: FightEvent } {
  const s0 = stats[0] ?? freshStats();
  const s1 = stats[1] ?? freshStats();
  const f0 = pair[0] ?? fighters[0]!;
  const f1 = pair[1] ?? fighters[1]!;
  const p0 = plans[0] ?? defaultPlan;
  const p1 = plans[1] ?? defaultPlan;

  const corner = (tick % 3 === 0 ? 1 : 0) as 0 | 1;
  const attacker = corner === 0 ? f0 : f1;
  const defender = corner === 0 ? f1 : f0;
  const plan = corner === 0 ? p0 : p1;
  const attStats = corner === 0 ? s0 : s1;
  const defStats = corner === 0 ? s1 : s0;

  const paceDrain = plan.pace === 'Alto' ? 2.4 : plan.pace === 'Baixo' ? 0.9 : 1.5;
  const canGrapple = rules === 'MMA';
  const landedTd = canGrapple && plan.focus === 'Queda' && tick % 7 === 0;

  const targetRegion = rules === 'Boxe' && plan.focus === 'Corpo' ? 1 : 0;
  const nextDefDamage = [...defStats.damage];
  nextDefDamage[targetRegion] = Math.min(100, (nextDefDamage[targetRegion] ?? 0) + (plan.pace === 'Alto' ? 3.5 : 2));

  const nextAttStats: FightStats = {
    ...attStats,
    stamina: Math.max(5, attStats.stamina - paceDrain),
    strikes: attStats.strikes + (plan.pace === 'Alto' ? 2 : 1),
    takedowns: attStats.takedowns + (landedTd ? 1 : 0),
  };

  const nextDefStats: FightStats = {
    ...defStats,
    stamina: Math.max(10, defStats.stamina - 0.8),
    damage: nextDefDamage,
  };

  const nextStats: [FightStats, FightStats] =
    corner === 0 ? [nextAttStats, nextDefStats] : [nextDefStats, nextAttStats];

  const event: FightEvent = landedTd
    ? {
        text: `${attacker.name} conecta queda limpa em ${defender.name} e assume o controle.`,
        corner,
        important: true,
        position: 'Controle no solo',
      }
    : {
        text: `${attacker.name} acerta golpe significativo em ${defender.name} (${plan.focus.toLowerCase()}).`,
        corner,
        important: tick % 6 === 0,
        position: 'Em pé',
      };

  return { stats: nextStats, event };
}