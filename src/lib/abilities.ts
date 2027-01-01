import type { Position, Unit } from '../types'
import { applyStatus } from './statuses'

export interface AbilityHandler {
  canActivate?: (unit: Unit) => boolean
  onActivate?: (unit: Unit) => void
  onAttack?: (attacker: Unit, target: Unit) => void
  canAttackPosition?: (unit: Unit, targetPos: Position) => boolean
}

const ABILITY_HANDLERS = {
  golem_stun: {
    canActivate(unit) {
      return unit.attacksThisTurn.length === 0
    },
    onActivate(unit) {
      unit.isAbilityActive = true
    },
    onAttack(attacker, target) {
      if (attacker.isAbilityActive) {
        attacker.isAbilityActive = false
        applyStatus(target, { type: 'stun', turnsLeft: 1 })
      }
    },
  },
  twin_dual_shot: {
    canAttackPosition(unit, targetPos) {
      const targetSide = Math.sign(targetPos.x - unit.pos.x)
      return !unit.attacksThisTurn.some(
        (pos) => Math.sign(pos.x - unit.pos.x) === targetSide
      )
    },
  },
  knight_shield: {
    // TODO: implement knight ability
    canActivate() {
      return false // stub until ability is implemented
    },
  },
} satisfies Record<string, AbilityHandler>

export function getAbilityHandler(id: AbilityId): AbilityHandler {
  return ABILITY_HANDLERS[id]
}

export type AbilityId = keyof typeof ABILITY_HANDLERS
