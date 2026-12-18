import type { BoardConfig, GridCoordinate, Unit, PlayerId } from '../types'
import { MOCK_CARDS, type CardId } from './cards'

export const BOARD_CONFIG = {
  columns: 4,
  rows: 6,
} as const satisfies BoardConfig

function createBoardTiles(): readonly GridCoordinate[] {
  const tiles: GridCoordinate[] = []
  for (let y = 0; y < BOARD_CONFIG.rows; y++) {
    for (let x = 0; x < BOARD_CONFIG.columns; x++) {
      tiles.push({ x, y })
    }
  }
  return tiles
}

export const BOARD_TILES = createBoardTiles()

function initUnit(cardId: CardId, owner: PlayerId, x: number, y: number): Unit {
  const card = MOCK_CARDS[cardId]

  return {
    instanceId: `${owner}-${cardId}-${x}-${y}`,
    cardId,
    card,
    owner,
    x,
    y,
    currentHp: card.hp,
  }
}

export function createInitialUnits(): Unit[] {
  return [
    initUnit('knight', 'player2', 1, 0),
    initUnit('golem', 'player2', 2, 0),
    initUnit('knight', 'player1', 1, 5),
    initUnit('golem', 'player1', 2, 5),
  ]
}

export function toCoordinateKey(x: number, y: number): string {
  return `${x},${y}`
}

export function indexUnitsByPosition(units: Unit[]): Map<string, Unit> {
  return new Map(units.map((unit) => [toCoordinateKey(unit.x, unit.y), unit]))
}
