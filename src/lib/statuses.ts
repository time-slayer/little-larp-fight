import type { StatusEffect, StatusType, Unit } from '../types'

export function hasStatus(unit: Unit, statusType: StatusType): boolean {
  return unit.statuses.some((status) => status.type === statusType)
}

export function isStunned(unit: Unit): boolean {
  return hasStatus(unit, 'stun')
}

export function applyStatus(unit: Unit, status: StatusEffect): void {
  const existing = unit.statuses.find((s) => s.type === status.type)
  if (existing) {
    existing.turnsLeft = Math.max(existing.turnsLeft, status.turnsLeft)
    return
  }
  unit.statuses.push({ ...status })
}

export function consumeStatus(unit: Unit, statusType: StatusType): boolean {
  if (!hasStatus(unit, statusType)) return false
  unit.statuses = unit.statuses.filter((status) => status.type !== statusType)
  return true
}

export function tickStatuses(unit: Unit): void {
  for (const status of unit.statuses) {
    status.turnsLeft -= 1
  }
  unit.statuses = unit.statuses.filter((status) => status.turnsLeft > 0)
}

export const STATUS_META: Record<StatusType, { label: string }> = {
  stun: { label: 'Stunned' },
}
