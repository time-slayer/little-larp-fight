import type {
  BoardConfig,
  GridCoordinate,
  Unit,
  PlayerId,
  GridOffset,
  GameState,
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

function spawnUnit(
  cardId: CardId,
  owner: PlayerId,
  x: number,
  y: number
): Unit {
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

function createInitialUnits(): Unit[] {
  return [
    spawnUnit('knight', 'p1', 1, 1),
    spawnUnit('golem', 'p1', 2, 0),
    spawnUnit('knight', 'p2', 1, 5),
    spawnUnit('golem', 'p2', 2, 5),
  ]
}

export function createInitialGameState(): GameState {
  return { currentPlayer: 'p1', units: createInitialUnits() }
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

function isInsideBoard(coord: GridCoordinate): boolean {
  return (
    coord.x >= 0 &&
    coord.x < BOARD_CONFIG.columns &&
    coord.y >= 0 &&
    coord.y < BOARD_CONFIG.rows
  )
}

function isPositionOccupied(
  coord: GridCoordinate,
  units: readonly Unit[]
): boolean {
  return units.some((unit) => unit.x === coord.x && unit.y === coord.y)
}

export function getValidMoves(
  unit: Pick<Unit, 'x' | 'y' | 'hasMoved' | 'hasAttacked'>,
  units: readonly Unit[]
): GridCoordinate[] {
  if (unit.hasMoved || unit.hasAttacked) return []

  const moves: GridCoordinate[] = []

  for (const { dx, dy } of MOVE_OFFSETS) {
    const nextCoordinate: GridCoordinate = { x: unit.x + dx, y: unit.y + dy }
    if (
      isInsideBoard(nextCoordinate) &&
      !isPositionOccupied(nextCoordinate, units)
    ) {
      moves.push(nextCoordinate)
    }
  }

  return moves
}

export function moveUnit(
  state: GameState,
  unitId: string,
  target: GridCoordinate
): boolean {
  const unit = state.units.find((unit) => unit.instanceId === unitId)
  if (!unit || unit.owner !== state.currentPlayer) return false

  const validMoves = getValidMoves(unit, state.units)
  const isValid = validMoves.some(
    (move) => move.x === target.x && move.y === target.y
  )
  if (!isValid) return false

  unit.x = target.x
  unit.y = target.y
  unit.hasMoved = true
  return true
}

function getNextPlayer(current: PlayerId): PlayerId {
  return current === 'p1' ? 'p2' : 'p1'
}

export function endTurn(state: GameState): void {
  state.currentPlayer = getNextPlayer(state.currentPlayer)

  for (const unit of state.units) {
    if (unit.owner === state.currentPlayer) {
      unit.hasMoved = false
      unit.hasAttacked = false
    }
  }
}
