import type {
  BoardConfig,
  GridCoordinate,
  Unit,
  PlayerId,
  GridOffset,
} from '../types'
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
    hasMoved: false,
    hasAttacked: false,
  }
}

export function createInitialUnits(): Unit[] {
  return [
    initUnit('knight', 'p1', 1, 1),
    initUnit('golem', 'p1', 2, 0),
    initUnit('knight', 'p2', 1, 5),
    initUnit('golem', 'p2', 2, 5),
  ]
}

export function toCoordinateKey(x: number, y: number): string {
  return `${x},${y}`
}

export function indexUnitsByPosition(
  units: readonly Unit[]
): Map<string, Unit> {
  return new Map(units.map((unit) => [toCoordinateKey(unit.x, unit.y), unit]))
}

const MOVE_OFFSETS: readonly GridOffset[] = [
  { dx: 0, dy: -1 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
  { dx: 1, dy: 0 },
]

function isInsideBoard(x: number, y: number): boolean {
  return x >= 0 && x < BOARD_CONFIG.columns && y >= 0 && y < BOARD_CONFIG.rows
}

function isPositionOccupied(
  x: number,
  y: number,
  units: readonly Unit[]
): boolean {
  return indexUnitsByPosition(units).has(toCoordinateKey(x, y))
}

export function getValidMoves(
  unit: Unit,
  units: readonly Unit[]
): GridCoordinate[] {
  if (unit.hasMoved || unit.hasAttacked) return []

  const moves: GridCoordinate[] = []

  for (const { dx, dy } of MOVE_OFFSETS) {
    const nx = unit.x + dx
    const ny = unit.y + dy

    if (isInsideBoard(nx, ny) && !isPositionOccupied(nx, ny, units)) {
      moves.push({ x: nx, y: ny })
    }
  }

  return moves
}

export function getNextPlayer(current: PlayerId): PlayerId {
  return current === 'p1' ? 'p2' : 'p1'
}
