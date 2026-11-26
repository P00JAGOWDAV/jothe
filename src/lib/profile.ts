import { AREAS } from '../i18n.ts'

const PROFILE_KEY = 'jothe-profile'

export interface ElderProfile {
  name: string
  area: string
  phone: string
}

/** Reads the elder's saved name, area, and phone. */
export function loadProfile(): ElderProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as Partial<ElderProfile>
    if (!data.name || !data.area || !data.phone) return null
    return { name: data.name, area: data.area, phone: data.phone }
  } catch {
    return null
  }
}

/** Remembers the elder so the form is asked only once. */
export function saveProfile(profile: ElderProfile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

/** Turns a typed area into the spelling stored on the chit. */
export function canonicalArea(typed: string): string {
  const clean = typed.trim()
  const found = AREAS.find(
    (area) =>
      area.value.toLowerCase() === clean.toLowerCase() ||
      area.en.toLowerCase() === clean.toLowerCase() ||
      area.kn === clean,
  )
  return found ? found.value : clean
}
