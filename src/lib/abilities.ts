import type { Unit } from '../types'
import { applyStatus } from './statuses'

export interface AbilityHooks {
  canActivate?: (unit: Unit) => boolean
  onActivate?: (unit: Unit) => void
  onAttack?: (attacker: Unit, target: Unit) => void
}

export const ABILITY_HANDLERS = {
  golem_stun: {
    canActivate(unit) {
      return !unit.hasAttacked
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
} satisfies Record<string, AbilityHooks>

export type AbilityId = keyof typeof ABILITY_HANDLERS
