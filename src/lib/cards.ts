import type { CardDefinition } from '../types'

export const MOCK_CARDS = {
  knight: {
    name: 'Knight',
    role: 'warrior',
    level: 2,
    hp: 4,
    shield: 2,
    attack: 1,
    attackPattern: [
      { dx: -1, dy: -1 }, // top-left
      { dx: 1, dy: -1 }, // top-rignt
      { dx: 0, dy: -1 }, // top
    ],
    // stub until knight ability is implemented
    // TODO: write knight ability name and desc
    ability: {
      id: 'knight_shield',
      name: '',
      description: '',
      type: 'active',
      cooldown: 3,
    },
  },
  golem: {
    name: 'Golem',
    role: 'tank',
    level: 3,
    hp: 9,
    attack: 1,
    attackPattern: [
      { dx: -1, dy: 0 }, // left
      { dx: 1, dy: 0 }, // rignt
      { dx: 0, dy: -1 }, // top
    ],
    ability: {
      id: 'golem_stun',
      name: 'Heavy Slam',
      description: 'Next attack this turn stuns the target for 1 turn',
      type: 'active',
      cooldown: 3,
    },
  },
  twin: {
    name: 'Twin',
    role: 'ranger',
    level: 4,
    hp: 3,
    attack: 2,
    attackPattern: [
      { dx: -1, dy: 0 },
      { dx: -1, dy: -1 },
      { dx: -1, dy: -2 },
      { dx: -1, dy: -3 },
      { dx: 1, dy: 0 },
      { dx: 1, dy: -1 },
      { dx: 1, dy: -2 },
      { dx: 1, dy: -3 },
    ],
    ability: {
      id: 'twin_dual_shot',
      name: 'Dual Shot',
      description:
        'Can attack once on the left side and once on the right side each turn',
      type: 'passive',
    },
  },
} satisfies Record<string, CardDefinition>

export type CardId = keyof typeof MOCK_CARDS

export const CARD_IDS = Object.keys(MOCK_CARDS) as CardId[]
