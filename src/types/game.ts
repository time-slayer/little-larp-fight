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
