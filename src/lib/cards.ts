import type { BaseCard } from '../types'

export const MOCK_CARDS = {
  knight: {
    name: 'Knight',
    role: 'WARRIOR',
    lvl: 2,
    hp: 4,
    def: 2,
    atk: 1,
    attackPattern: [
      { dx: -1, dy: -1 }, // top-left
      { dx: 1, dy: -1 }, // top-rignt
      { dx: 0, dy: -1 }, // top
    ],
  },
  golem: {
    name: 'Golem',
    role: 'TANK',
    lvl: 3,
    hp: 9,
    atk: 1,
    attackPattern: [
      { dx: -1, dy: 0 }, // left
      { dx: 1, dy: 0 }, // rignt
      { dx: 0, dy: -1 }, // top
    ],
  },

  test: {
    name: 'Test Card',
    role: 'RANGER',
    lvl: 2,
    hp: 4,
    def: 2,
    atk: 1,
    attackPattern: [
      { dx: -1, dy: -1 }, // top-left
      { dx: 1, dy: -1 }, // top-rignt
      { dx: 0, dy: -1 }, // top
    ],
  },
} satisfies Record<string, BaseCard>

export type CardId = keyof typeof MOCK_CARDS
