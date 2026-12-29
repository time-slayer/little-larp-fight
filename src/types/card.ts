import type { CardId } from '../lib/cards'
import type { Offset, Position } from './game'
import type { PlayerId } from './player'

export type BaseCard = Readonly<{
  name: string
  role: CardRole
  lvl: number
  hp: number
  def?: number
  atk: number
  attackPattern: Offset[]
  ability?: Ability
}>

export type CardRole = 'warrior' | 'ranger' | 'tank'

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
    targetPattern: Offset[]
  }
}

export interface Unit {
  readonly id: string
  readonly cardId: CardId
  readonly card: BaseCard
  readonly owner: PlayerId
  pos: Position
  currentHp: number
  hasMoved: boolean
  hasAttacked: boolean
}
