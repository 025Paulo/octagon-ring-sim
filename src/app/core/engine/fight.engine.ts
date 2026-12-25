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
  strikes: number; // golpes que acertaram
  takedowns: number;
  control: number; // ações em posição dominante
  submissionAttempts: number;
}

export interface FightState {
  position: 'Em pé' | 'Clinch' | 'Solo';
  top: 0 | 1 | null; // quem está por cima no solo
}

export interface Finish {
  winner: 0 | 1;
  method: 'Nocaute' | 'Nocaute técnico' | 'Finalização';
}

export type Rng = () => number;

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
  control: 0,
  submissionAttempts: 0,
});

export const standing = (): FightState => ({ position: 'Em pé', top: null });

export function focusOptions(rules: Rules): string[] {
  return rules === 'Boxe'
    ? ['Cabeça', 'Corpo', 'Volume']
    : ['Trocação', 'Queda', 'Finalização', 'Controle'];
}

export function normalizePlan(plan: Plan, rules: Rules): Plan {
  const valid = focusOptions(rules);
  return valid.includes(plan.focus) ? plan : { ...plan, focus: valid[0]! };
}

// Ajuste o equilíbrio do jogo aqui
export const BALANCE = {
  strikeBase: 0.45,
  takedownBase: 0.35,
  submissionBase: 0.025,
  damage: 1.7,
  knockout: 0.07,
  staminaCost: 1.6,
};

const [STR, POW, DEF, WRE, GRA, TDD, CAR] = [0, 1, 2, 3, 4, 5, 6] as const;
const PACE = { Baixo: 0.8, Médio: 1, Alto: 1.25 };
const PACE_COST = { Baixo: 0.7, Médio: 1, Alto: 1.5 };
const STANCE = {
  Pressão: { initiative: 1.15, defense: 0, cost: 1.15 },
  'Contra-ataque': { initiative: 0.85, defense: 3, cost: 1 },
  Defensivo: { initiative: 0.8, defense: 9, cost: 0.85 },
};

type Action = 'strike' | 'takedown' | 'clinch' | 'break' | 'hold' | 'submission' | 'escape';
type Weights = Partial<Record<Action, number>>;

function pick(weights: Weights, rng: Rng): Action {
  const entries = Object.entries(weights) as [Action, number][];
  let roll = rng() * entries.reduce((sum, [, w]) => sum + w, 0);
  for (const [action, w] of entries) {
    roll -= w;
    if (roll < 0) return action;
  }
  return entries[entries.length - 1]![0];
}

function chooseAction(state: FightState, me: 0 | 1, plan: Plan, rules: Rules): Weights {
  const mma = rules === 'MMA';
  const focus = plan.focus;

  if (state.position === 'Solo') {
    if (state.top !== me) {
      return { escape: 0.65, submission: focus === 'Finalização' ? 0.25 : 0.08, strike: 0.15 };
    }
    if (focus === 'Finalização') return { submission: 0.22, strike: 0.43, hold: 0.35 };
    if (focus === 'Controle') return { hold: 0.55, strike: 0.4, submission: 0.05 };
    if (focus === 'Trocação') return { break: 0.4, strike: 0.6 };
    return { strike: 0.5, hold: 0.4, submission: 0.1 };
  }

  if (!mma) {
    return state.position === 'Clinch' ? { break: 0.6, strike: 0.4 } : { strike: 0.92, clinch: 0.08 };
  }

  const grappler = focus !== 'Trocação';
  if (state.position === 'Clinch') {
    return { strike: 0.45, takedown: grappler ? 0.35 : 0.1, break: grappler ? 0.2 : 0.45 };
  }
  if (focus === 'Queda') return { strike: 0.5, takedown: 0.4, clinch: 0.1 };
  if (focus === 'Controle') return { strike: 0.4, takedown: 0.25, clinch: 0.35 };
  if (focus === 'Finalização') return { strike: 0.55, takedown: 0.35, clinch: 0.1 };
  return { strike: 0.85, takedown: 0.05, clinch: 0.1 };
}

// atributo efetivo: cansaço tira até 40%
function eff(f: Fighter, s: FightStats, attr: number): number {
  return f.attrs[attr]! * (0.6 + 0.4 * (s.stamina / 100));
}

function succeeds(attack: number, defense: number, base: number, rng: Rng): boolean {
  return rng() < Math.min(0.9, Math.max(0.03, base + (attack - defense) / 100));
}

export function advanceFight(
  stats: [FightStats, FightStats],
  pair: [Fighter, Fighter],
  plans: [Plan, Plan],
  rules: Rules,
  state: FightState = standing(),
  rng: Rng = Math.random,
): { stats: [FightStats, FightStats]; state: FightState; event: FightEvent; finish?: Finish } {
  const next: [FightStats, FightStats] = [
    { ...stats[0], damage: [...stats[0].damage] },
    { ...stats[1], damage: [...stats[1].damage] },
  ];
  let nextState: FightState = { ...state };

  // 1. quem toma a iniciativa
  const weight = (i: 0 | 1) => {
    const attr = state.position === 'Solo' ? GRA : state.position === 'Clinch' ? WRE : STR;
    const position = state.position === 'Solo' ? (state.top === i ? 2 : 1) : 1;
    return (
      eff(pair[i], stats[i], attr) *
      PACE[plans[i].pace] *
      STANCE[plans[i].stance].initiative *
      position
    );
  };
  let me: 0 | 1 = rng() * (weight(0) + weight(1)) < weight(0) ? 0 : 1;
  let foe: 0 | 1 = me === 0 ? 1 : 0;

  // 2. o que ele tenta fazer
  const action = pick(chooseAction(state, me, plans[me], rules), rng);

  // 3. custo de energia: cardio reduz, dano no corpo aumenta
  const effort = action === 'takedown' || action === 'submission' ? 1.8 : action === 'hold' ? 0.6 : 1;
  const spend = (i: 0 | 1, amount: number) => {
    const cardio = 1.6 - pair[i].attrs[CAR]! / 100;
    const body = 1 + next[i].damage[1]! / 100;
    next[i].stamina = Math.max(5, next[i].stamina - amount * cardio * body);
  };
  spend(me, BALANCE.staminaCost * effort * PACE_COST[plans[me].pace] * STANCE[plans[me].stance].cost);
  spend(foe, 0.3);

  let text = '';
  let important = false;
  let finish: Finish | undefined;

  const defense = (i: 0 | 1, attr: number) =>
    eff(pair[i], next[i], attr) + STANCE[plans[i].stance].defense;

  // golpe de `a` em `d`
  const strike = (a: 0 | 1, d: 0 | 1, prefix = '') => {
    const volume = plans[a].focus === 'Volume';
    const hurt = next[d].damage[0]! * 0.1 + next[d].damage[2]! * 0.1;
    const onTop = nextState.position === 'Solo' && nextState.top === a;
    const base = BALANCE.strikeBase + (volume ? 0.07 : 0) + (onTop ? 0.1 : 0);

    if (!succeeds(eff(pair[a], next[a], STR), defense(d, DEF) - hurt, base, rng)) {
      text = `${prefix}${pair[d].name} defende o golpe de ${pair[a].name}.`;
      return false;
    }

    let region = 0;
    const roll = rng();
    if (rules === 'Boxe') {
      const headShare = plans[a].focus === 'Corpo' ? 0.3 : plans[a].focus === 'Cabeça' ? 0.75 : 0.6;
      region = roll < headShare ? 0 : 1;
    } else if (nextState.position === 'Em pé') {
      region = roll < 0.6 ? 0 : roll < 0.8 ? 1 : 2;
    } else {
      region = roll < 0.65 ? 0 : 1;
    }

    const power = (eff(pair[a], next[a], POW) / 80) ** 2;
    const amount = BALANCE.damage * power * (0.5 + rng()) * (volume ? 0.75 : 1);
    next[d].damage[region] = Math.min(100, next[d].damage[region]! + amount);
    next[a].strikes += 1;
    if (region === 1) spend(d, amount * 0.4);

    const where = ['na cabeça', 'no corpo', 'nas pernas'][region];
    text = `${prefix}${pair[a].name} acerta ${pair[d].name} ${where}.`;

    const koChance = BALANCE.knockout * (next[d].damage[0]! / 100) * power;
    if (region === 0 && rng() < koChance) {
      finish = { winner: a, method: 'Nocaute' };
      text = `${pair[a].name} NOCAUTEIA ${pair[d].name}!`;
    } else if (next[d].damage[region]! >= 100) {
      finish = { winner: a, method: 'Nocaute técnico' };
      text = `O árbitro interrompe: nocaute técnico para ${pair[a].name}.`;
    }
    return true;
  };

  // 4. resolver a ação
  switch (action) {
    case 'strike': {
      const landed = strike(me, foe);
      if (!landed && plans[foe].stance === 'Contra-ataque' && rng() < 0.4) {
        spend(foe, 0.8);
        if (strike(foe, me, 'Contra-ataque: ')) {
          [me, foe] = [foe, me];
          important = true;
        }
      }
      break;
    }
    case 'takedown':
      if (succeeds(eff(pair[me], next[me], WRE), defense(foe, TDD), BALANCE.takedownBase, rng)) {
        next[me].takedowns += 1;
        nextState = { position: 'Solo', top: me };
        text = `${pair[me].name} derruba ${pair[foe].name}.`;
        important = true;
      } else {
        text = `${pair[foe].name} defende a queda.`;
      }
      break;
    case 'clinch':
      if (succeeds(eff(pair[me], next[me], WRE), defense(foe, DEF), 0.5, rng)) {
        nextState = { position: 'Clinch', top: null };
        text = `${pair[me].name} trava o clinch.`;
      } else {
        text = `${pair[foe].name} evita o clinch.`;
      }
      break;
    case 'break':
      nextState = standing();
      text = `${pair[me].name} se separa e a luta volta em pé.`;
      break;
    case 'escape':
      if (succeeds(eff(pair[me], next[me], GRA), defense(foe, GRA), 0.4, rng)) {
        nextState = standing();
        text = `${pair[me].name} escapa e fica em pé.`;
        important = true;
      } else {
        text = `${pair[foe].name} mantém ${pair[me].name} no chão.`;
      }
      break;
    case 'hold':
      text = `${pair[me].name} controla por cima.`;
      if (rng() < 0.15) {
        nextState = standing();
        text = 'Pouca ação no solo: o árbitro manda levantar.';
      }
      break;
    case 'submission': {
      next[me].submissionAttempts += 1;
      important = true;
      // diferença de grappling pesa pouco por tentativa, porque há várias por luta
      const edge = (eff(pair[me], next[me], GRA) - defense(foe, GRA)) / 500;
      const fromBottom = state.top !== me ? -0.01 : 0;
      const tired = (100 - next[foe].stamina) / 2000;
      const chance = BALANCE.submissionBase + edge + fromBottom + tired;
      if (rng() < Math.min(0.3, Math.max(0.005, chance))) {
        finish = { winner: me, method: 'Finalização' };
        text = `${pair[me].name} FINALIZA ${pair[foe].name}!`;
      } else {
        text = `${pair[foe].name} sobrevive à finalização de ${pair[me].name}.`;
      }
      break;
    }
  }

  if (nextState.position === 'Solo' && nextState.top !== null) next[nextState.top].control += 1;

  const position = nextState.position === 'Solo' ? 'Controle no solo' : nextState.position;
  return {
    stats: next,
    state: nextState,
    event: { text, corner: me, important: important || !!finish, position },
    finish,
  };
}

// o que aconteceu só neste round
export function roundDelta(now: FightStats, start: FightStats): FightStats {
  return {
    stamina: now.stamina,
    damage: now.damage.map((d, i) => d - (start.damage[i] ?? 0)),
    strikes: now.strikes - start.strikes,
    takedowns: now.takedowns - start.takedowns,
    control: now.control - start.control,
    submissionAttempts: now.submissionAttempts - start.submissionAttempts,
  };
}

export function roundScore(a: FightStats, b: FightStats): [number, number] {
  const points = (me: FightStats, foe: FightStats) =>
    me.strikes +
    me.takedowns * 3 +
    me.control * 0.3 +
    me.submissionAttempts * 2 +
    foe.damage.reduce((sum, d) => sum + d, 0) * 0.5;

  const diff = points(a, b) - points(b, a);
  if (Math.abs(diff) < 1) return [10, 10];
  const loser = Math.abs(diff) > 35 ? 8 : 9;
  return diff > 0 ? [10, loser] : [loser, 10];
}
