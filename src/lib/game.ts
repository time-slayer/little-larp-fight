import type {
  BoardConfig,
  Position,
  Unit,
  PlayerId,
  Offset,
  GameState,
  UnitPlacement,
} from '../types'
import { getAbilityHandler } from './abilities'
import { MOCK_CARDS } from './cards'
import { isStunned, tickStatuses } from './statuses'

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

function spawnUnit({ cardId, owner, pos }: UnitPlacement): Unit {
  const card = MOCK_CARDS[cardId]

  return {
    id: crypto.randomUUID(),
    cardId,
    card,
    owner,
    pos: { x: pos.x, y: pos.y },
    currentHp: card.hp,
    hasMoved: false,
    attacksThisTurn: [],
    abilityCooldown: 0,
    isAbilityActive: false,
    statuses: [],
  }
}

export function createGameState(setup: readonly UnitPlacement[]): GameState {
  return {
    currentPlayer: 'p1',
    units: setup.map((placement) => spawnUnit(placement)),
    winner: null,
  }
}

export function canStartGame(units: readonly Unit[]): boolean {
  return hasUnits('p1', units) && hasUnits('p2', units)
}

export function snapshotSetup(units: readonly Unit[]): UnitPlacement[] {
  return units.map((unit) => ({
    cardId: unit.cardId,
    owner: unit.owner,
    pos: { x: unit.pos.x, y: unit.pos.y },
  }))
}

export function toPositionKey(pos: Position): string {
  return `${pos.x},${pos.y}`
}

export function indexUnitsByPosition(
  units: readonly Unit[]
): Map<string, Unit> {
  return new Map(units.map((unit) => [toPositionKey(unit.pos), unit]))
}

const MOVE_OFFSETS: readonly Offset[] = [
  { dx: 0, dy: -1 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
  { dx: 1, dy: 0 },
]

function isSamePosition(a: Position, b: Position): boolean {
  return a.x === b.x && a.y === b.y
}

function isInsideBoard(pos: Position): boolean {
  return (
    pos.x >= 0 &&
    pos.x < BOARD_CONFIG.columns &&
    pos.y >= 0 &&
    pos.y < BOARD_CONFIG.rows
  )
}

function getUnitAt(pos: Position, units: readonly Unit[]): Unit | undefined {
  return units.find((unit) => isSamePosition(unit.pos, pos))
}

function getUnitById(unitId: string, units: readonly Unit[]): Unit | undefined {
  return units.find((unit) => unit.id === unitId)
}

export function getValidMoves(unit: Unit, units: readonly Unit[]): Position[] {
  if (unit.hasMoved || hasAttacked(unit) || isStunned(unit)) return []

  const moves: Position[] = []

  for (const { dx, dy } of MOVE_OFFSETS) {
    const targetPos: Position = { x: unit.pos.x + dx, y: unit.pos.y + dy }
    if (isInsideBoard(targetPos) && !getUnitAt(targetPos, units)) {
      moves.push(targetPos)
    }
  }

  return moves
}

export function moveUnit(
  state: GameState,
  unitId: string,
  targetPos: Position
): boolean {
  if (state.winner) return false

  const unit = getUnitById(unitId, state.units)
  if (!unit || unit.owner !== state.currentPlayer) return false

  const validMoves = getValidMoves(unit, state.units)
  const isValid = validMoves.some((move) => isSamePosition(move, targetPos))
  if (!isValid) return false

  unit.pos = { x: targetPos.x, y: targetPos.y }
  unit.hasMoved = true
  return true
}

// --- Attack ---
function hasAttacked(unit: Unit): boolean {
  return unit.attacksThisTurn.length > 0
}

function canAttackPosition(unit: Unit, targetPos: Position): boolean {
  const handler = getAbilityHandler(unit.card.ability.id)

  return handler.canAttackPosition
    ? handler.canAttackPosition(unit, targetPos)
    : !hasAttacked(unit)
}

export function getAttackRange(unit: Unit): Position[] {
  const dir = unit.owner === 'p1' ? 1 : -1
  const tiles: Position[] = []

  for (const { dx, dy } of unit.card.attackPattern) {
    const targetPos: Position = {
      x: unit.pos.x + dx * dir,
      y: unit.pos.y + dy * dir,
    }
    if (isInsideBoard(targetPos)) {
      tiles.push(targetPos)
    }
  }

  return tiles
}

export function getValidAttacks(
  unit: Unit,
  units: readonly Unit[]
): Position[] {
  if (isStunned(unit)) return []

  const attacks: Position[] = []

  for (const pos of getAttackRange(unit)) {
    if (!canAttackPosition(unit, pos)) continue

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
  const isValid = validAttacks.some((pos) => isSamePosition(pos, target.pos))
  if (!isValid) return false

  target.currentHp -= attacker.card.attack
  attacker.attacksThisTurn.push({ x: target.pos.x, y: target.pos.y })

  const handler = getAbilityHandler(attacker.card.ability.id)
  handler.onAttack?.(attacker, target)

  if (target.currentHp <= 0) {
    removeUnit(state, target.id)
    state.winner = getWinner(state.units)
  }

  return true
}

function hasUnits(owner: PlayerId, units: readonly Unit[]): boolean {
  return units.some((unit) => unit.owner === owner)
}

function getWinner(units: readonly Unit[]): PlayerId | null {
  if (!hasUnits('p1', units)) return 'p2'
  if (!hasUnits('p2', units)) return 'p1'
  return null
}

function getNextPlayer(current: PlayerId): PlayerId {
  return current === 'p1' ? 'p2' : 'p1'
}

export function endTurn(state: GameState): void {
  if (state.winner) return

  for (const unit of state.units) {
    if (unit.owner === state.currentPlayer) {
      tickStatuses(unit)
      unit.isAbilityActive = false
    }
  }

  state.currentPlayer = getNextPlayer(state.currentPlayer)

  for (const unit of state.units) {
    if (unit.owner === state.currentPlayer) {
      unit.hasMoved = false
      unit.attacksThisTurn = []
      if (unit.abilityCooldown > 0) {
        unit.abilityCooldown -= 1
      }
    }
  }
}

export function toPositionKeySet(
  positions: readonly Position[]
): ReadonlySet<string> {
  return new Set<string>(positions.map(toPositionKey))
}

export function placeUnit(state: GameState, placement: UnitPlacement): boolean {
  const { cardId, owner, pos } = placement
  if (!isInsideBoard(pos)) return false

  const existing = getUnitAt(pos, state.units)
  if (existing) {
    if (existing.cardId === cardId && existing.owner === owner) return false
    removeUnit(state, existing.id)
  }

  state.units.push(spawnUnit(placement))
  return true
}

export function removeUnit(state: GameState, unitId: string): void {
  state.units = state.units.filter((unit) => unit.id !== unitId)
}

export function teleportUnit(
  state: GameState,
  unitId: string,
  target: Position
): boolean {
  if (!isInsideBoard(target)) return false

  const unit = getUnitById(unitId, state.units)
  if (!unit) return false

  const occupant = getUnitAt(target, state.units)
  if (occupant) {
    if (occupant.id === unit.id) return false
    occupant.pos = { x: unit.pos.x, y: unit.pos.y }
  }

  unit.pos = { x: target.x, y: target.y }
  return true
}

export function canActivateAbility(state: GameState, unit: Unit): boolean {
  if (state.winner) return false
  if (unit.owner !== state.currentPlayer) return false
  if (isStunned(unit)) return false

  const ability = unit.card.ability
  if (ability.type !== 'active') return false
  if (unit.abilityCooldown > 0) return false

  const handler = getAbilityHandler(ability.id)
  return handler.canActivate ? handler.canActivate(unit) : true
}

export function activateAbility(state: GameState, unitId: string): boolean {
  const unit = getUnitById(unitId, state.units)
  if (!unit || !canActivateAbility(state, unit)) return false

  const ability = unit.card.ability
  if (ability.type !== 'active') return false

  const handler = getAbilityHandler(ability.id)
  handler.onActivate?.(unit)
  unit.abilityCooldown = ability.cooldown
  return true
}
