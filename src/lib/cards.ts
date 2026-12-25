import type { BaseCard } from '../types'

export const MOCK_CARDS = {
  knight: {
    name: 'Knight',
    role: 'warrior',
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
    role: 'tank',
    lvl: 3,
    hp: 9,
    atk: 1,
    attackPattern: [
      { dx: -1, dy: 0 }, // left
      { dx: 1, dy: 0 }, // rignt
      { dx: 0, dy: -1 }, // top
    ],
  },
  twin: {
    name: 'Twin',
    role: 'ranger',
    lvl: 4,
    hp: 3,
    atk: 2,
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
  },
} satisfies Record<string, BaseCard>

export type CardId = keyof typeof MOCK_CARDS

export const CARD_IDS = Object.keys(MOCK_CARDS) as CardId[]
