import type {
  BoardConfig,
  Position,
  Unit,
  PlayerId,
  Offset,
  GameState,
} from '../types'
import { MOCK_CARDS, type CardId } from './cards'

export const BOARD_CONFIG = {
  columns: 4,
  rows: 6,
} as const satisfies BoardConfig

function createBoardTiles(): readonly Position[] {
  const tiles: Position[] = []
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
    id: `${owner}-${cardId}-${x}-${y}`,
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
    spawnUnit('knight', 'p2', 1, 1),
    spawnUnit('golem', 'p2', 2, 0),
    spawnUnit('knight', 'p1', 1, 5),
    spawnUnit('golem', 'p1', 2, 4),
    spawnUnit('twin', 'p1', 2, 5),
  ]
}

export function createInitialGameState(): GameState {
  return { currentPlayer: 'p1', units: createInitialUnits(), winner: null }
}

export function toCoordinateKey(x: number, y: number): string {
  return `${x},${y}`
}

export function indexUnitsByPosition(
  units: readonly Unit[]
): Map<string, Unit> {
  return new Map(units.map((unit) => [toCoordinateKey(unit.x, unit.y), unit]))
}

const MOVE_OFFSETS: readonly Offset[] = [
  { dx: 0, dy: -1 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
  { dx: 1, dy: 0 },
]

function isInsideBoard(coord: Position): boolean {
  return (
    coord.x >= 0 &&
    coord.x < BOARD_CONFIG.columns &&
    coord.y >= 0 &&
    coord.y < BOARD_CONFIG.rows
  )
}

function getUnitAt(coord: Position, units: readonly Unit[]): Unit | undefined {
  return units.find((unit) => unit.x === coord.x && unit.y === coord.y)
}

function getUnitById(unitId: string, units: readonly Unit[]): Unit | undefined {
  return units.find((unit) => unit.id === unitId)
}

export function getValidMoves(unit: Unit, units: readonly Unit[]): Position[] {
  if (unit.hasMoved || unit.hasAttacked) return []

  const moves: Position[] = []

  for (const { dx, dy } of MOVE_OFFSETS) {
    const target: Position = { x: unit.x + dx, y: unit.y + dy }
    if (isInsideBoard(target) && !getUnitAt(target, units)) {
      moves.push(target)
    }
  }

  return moves
}

export function moveUnit(
  state: GameState,
  unitId: string,
  target: Position
): boolean {
  if (state.winner) return false

  const unit = getUnitById(unitId, state.units)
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

export function getAttackRange(unit: Unit): Position[] {
  const dir = unit.owner === 'p1' ? 1 : -1
  const tiles: Position[] = []

  for (const { dx, dy } of unit.card.attackPattern) {
    const target: Position = { x: unit.x + dx * dir, y: unit.y + dy * dir }
    if (isInsideBoard(target)) {
      tiles.push(target)
    }
  }

  return tiles
}

export function getValidAttacks(
  unit: Unit,
  units: readonly Unit[]
): Position[] {
  if (unit.hasAttacked) return []

  const attacks: Position[] = []

  for (const pos of getAttackRange(unit)) {
    const targetUnit = getUnitAt(pos, units)
    if (targetUnit && targetUnit.owner !== unit.owner) {
      attacks.push(pos)
    }
  }

  return attacks
}

export function attackUnit(
  state: GameState,
  attackerId: string,
  targetId: string
): boolean {
  if (state.winner) return false

  const attacker = getUnitById(attackerId, state.units)
  const target = getUnitById(targetId, state.units)
  if (!attacker || !target) return false
  if (attacker.owner !== state.currentPlayer) return false
  if (attacker.owner === target.owner) return false

  const validAttacks = getValidAttacks(attacker, state.units)
  const isValid = validAttacks.some(
    (pos) => pos.x === target.x && pos.y === target.y
  )
  if (!isValid) return false

  target.currentHp -= attacker.card.atk
  attacker.hasAttacked = true

  if (target.currentHp <= 0) {
    state.units = state.units.filter((unit) => unit.id !== target.id)
    state.winner = getWinner(state.units)
  }

  return true
}

function getWinner(units: readonly Unit[]): PlayerId | null {
  const hasP1 = units.some((unit) => unit.owner === 'p1')
  const hasP2 = units.some((unit) => unit.owner === 'p2')

  if (!hasP1) return 'p2'
  if (!hasP2) return 'p1'
  return null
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

export function toPositionKeySet(
  positions: readonly Position[]
): ReadonlySet<string> {
  return new Set<string>(positions.map((pos) => toCoordinateKey(pos.x, pos.y)))
}
