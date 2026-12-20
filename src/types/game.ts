import type { Unit } from './card'
import type { PlayerId } from './player'

export interface BoardConfig {
  columns: number
  rows: number
}

export interface GridCoordinate {
  readonly x: number
  readonly y: number
}

export interface GridOffset {
  readonly dx: number
  readonly dy: number
}

export interface GameState {
  units: Unit[]
  currentPlayer: PlayerId
}
