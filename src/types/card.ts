import type { AbilityId } from '../lib/abilities'
import type { CardId } from '../lib/cards'
import type { Offset, Position } from './game'
import type { PlayerId } from './player'

export type CardRole = 'warrior' | 'ranger' | 'tank'

export interface CardDefinition {
  readonly name: string
  readonly role: CardRole
  readonly level: number
  readonly hp: number
  readonly attack: number
  readonly shield?: number
  readonly attackPattern: Offset[]
  readonly ability: CardAbility
}

export type StatusType = 'stun'

export interface StatusEffect {
  readonly type: StatusType
  turnsLeft: number
}

interface Ability {
  readonly id: AbilityId
  readonly name: string
  readonly description: string
}

interface ActiveAbility extends Ability {
  readonly type: 'active'
  readonly cooldown: number
}

interface PassiveAbility extends Ability {
  readonly type: 'passive'
}

export type CardAbility = ActiveAbility | PassiveAbility

export interface Unit {
  readonly id: string
  readonly cardId: CardId
  readonly card: CardDefinition
  readonly owner: PlayerId
  pos: Position
  currentHp: number
  hasMoved: boolean
  attacksThisTurn: Position[]
  abilityCooldown: number
  isAbilityActive: boolean
  statuses: StatusEffect[]
}
