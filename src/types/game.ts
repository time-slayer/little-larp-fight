import type { CardId } from '../lib/cards'
import type { Unit } from './card'
import type { PlayerId } from './player'

export interface BoardConfig {
  columns: number
  rows: number
}

export interface Position {
  readonly x: number
  readonly y: number
}

export interface Offset {
  readonly dx: number
  readonly dy: number
}

export interface GameState {
  units: Unit[]
  currentPlayer: PlayerId
  winner: PlayerId | null
}

export interface UnitPlacement {
  readonly cardId: CardId
  readonly owner: PlayerId
  readonly pos: Position
}
