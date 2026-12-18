import type { GridOffset } from './game'
import type { PlayerId } from './player'

export type BaseCard = Readonly<{
  name: string
  role: CardRole
  lvl: number
  hp: number
  def?: number
  atk: number
  attackPattern: GridOffset[]
  ability?: Ability
}>

export type CardRole = 'WARRIOR' | 'RANGER' | 'TANK'

export interface Ability {
  id: string
  name: string
  description: string
  type: 'ACTIVE' | 'PASSIVE'
  trigger: 'ON_ATTACK' | 'ON_ACTIVATE'
  cooldown?: number
  payload: {
    statusType?: 'STUN' | 'WEAKEN'
    duration?: number
    targetPattern: GridOffset[]
  }
}

export interface Unit {
  readonly instanceId: string
  readonly cardId: string
  readonly card: BaseCard
  readonly owner: PlayerId
  x: number
  y: number
  currentHp: number
  hasMoved: boolean
  hasAttacked: boolean
}
