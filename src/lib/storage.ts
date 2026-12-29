import type { UnitPlacement } from '../types'

const SETUP_STORAGE_KEY = 'llf_setup'

export function saveSetup(setup: UnitPlacement[]) {
  localStorage.setItem(SETUP_STORAGE_KEY, JSON.stringify(setup))
}

export function loadSetup(): UnitPlacement[] {
  const raw = localStorage.getItem(SETUP_STORAGE_KEY)
  if (!raw) return []

  const parsed = JSON.parse(raw) as UnitPlacement[]
  return parsed
}
