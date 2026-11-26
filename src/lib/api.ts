import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Chit, HelpType, Source, SusScore } from '../types.ts'

// SUPABASE MODE: when both keys are in .env.local, chits are shared online between all phones.
// LOCAL MODE: without the keys, chits stay in this browser only (good for demos).
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase: SupabaseClient | null = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null

/** True when the app is connected to the shared Supabase database. */
export const isCloud = supabase !== null

/** Turns a Supabase error into a normal JavaScript error. */
function fail(error: { message: string } | null, what: string): never {
  throw new Error(`${what}: ${error?.message ?? 'unknown error'}`)
}

/** Uploads a voice recording to the 'voice' storage bucket and returns its public link. */
async function uploadAudio(db: SupabaseClient, blob: Blob): Promise<string> {
  const extension = blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : 'webm'
  const path = `${crypto.randomUUID()}.${extension}`
  const { error } = await db.storage.from('voice').upload(path, blob, { contentType: blob.type || 'audio/webm' })
  if (error) fail(error, 'Could not upload recording')
  return db.storage.from('voice').getPublicUrl(path).data.publicUrl
}

const CHITS_KEY = 'jothe-chits'
const SUS_KEY = 'jothe-sus'

export interface ChitInput {
  help_type: HelpType
  source: Source
  language: string | null
  elder_name: string
  area: string
  phone: string | null
  time_slot: string | null
  note: string | null
  original_text: string | null
  english_text: string | null
  post_seconds: number | null
  taps: number | null
}

export interface SusInput {
  role: string
  answers: number[]
  score: number
}

/** Reads a JSON list from this browser, or null the first time. */
function readList<T>(key: string): T[] | null {
  const raw = localStorage.getItem(key)
  if (raw === null) return null
  try {
    const parsed = JSON.parse(raw) as T[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/** Builds the six sample chits shown before any real request exists. */
function demoChits(): Chit[] {
  const samples: Array<Pick<Chit, 'number' | 'area' | 'elder_name' | 'help_type' | 'source' | 'note' | 'time_slot' | 'phone'> & Partial<Chit>> = [
    {
      number: 1,
      area: 'Basavanagudi',
      elder_name: 'Lakshmi Rao',
      help_type: 'bill',
      source: 'keypad',
      note: 'The electricity bill is on the table.',
      time_slot: 'Morning',
      phone: '9000000001',
    },
    {
      number: 2,
      area: 'Jayanagar',
      elder_name: 'Venkatesh',
      help_type: 'doctor',
      source: 'keypad',
      note: 'Clinic visit tomorrow morning.',
      time_slot: 'Morning',
      phone: '9000000002',
    },
    {
      number: 3,
      area: 'Malleswaram',
      elder_name: 'Saroja',
      help_type: 'medicine',
      source: 'keypad',
      note: 'Blood pressure tablets from the medical shop.',
      time_slot: 'Afternoon',
      phone: '9000000003',
    },
    {
      number: 4,
      area: 'Rajajinagar',
      elder_name: 'Ibrahim',
      help_type: 'errand',
      source: 'keypad',
      note: 'Rice, milk, and dal from the shop.',
      time_slot: 'Evening',
      phone: '9000000004',
    },
    {
      number: 5,
      area: 'JP Nagar',
      elder_name: 'Padma',
      help_type: 'chat',
      source: 'keypad',
      note: 'I would like someone to talk with.',
      time_slot: null,
      phone: '9000000005',
    },
    {
      number: 6,
      area: 'Basavanagudi',
      elder_name: 'Gangamma',
      help_type: 'speak',
      source: 'voice',
      note: null,
      time_slot: 'Afternoon',
      phone: '9000000006',
      language: 'kn',
      original_text: 'ಮನೆ ಬಾಗಿಲು ಸರಿಪಡಿಸಲು ಸಹಾಯ ಬೇಕು',
    },
  ]

  return samples.map((sample, index) => ({
    id: `demo-${sample.number}`,
    number: sample.number,
    created_at: new Date(Date.UTC(2026, 10, 20, 9, index * 15)).toISOString(),
    help_type: sample.help_type,
    source: sample.source,
    language: sample.language ?? 'en',
    elder_name: sample.elder_name,
    area: sample.area,
    phone: sample.phone,
    time_slot: sample.time_slot,
    note: sample.note,
    original_text: sample.original_text ?? null,
    english_text: null,
    audio_url: null,
    status: 'open',
    helper_name: null,
    accepted_at: null,
    done_at: null,
    thanks: 0,
    post_seconds: 30 + index * 8,
    taps: 2 + (index % 3),
    is_demo: true,
  }))
}

/** Loads chits, and plants the demo set the first time the app opens. */
function readChits(): Chit[] {
  const stored = readList<Chit>(CHITS_KEY)
  if (stored === null) {
    const seeded = demoChits()
    localStorage.setItem(CHITS_KEY, JSON.stringify(seeded))
    return seeded
  }
  return stored
}

/** Writes the full chit list back to this browser. */
function writeChits(chits: Chit[]) {
  localStorage.setItem(CHITS_KEY, JSON.stringify(chits))
}

/** Loads saved SUS surveys, or an empty list. */
function readScores(): SusScore[] {
  return readList<SusScore>(SUS_KEY) ?? []
}

/** Turns a short recording into a data URL the browser can store. */
function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error ?? new Error('Could not read audio'))
    reader.readAsDataURL(blob)
  })
}

/** Next chit number, one higher than any chit already saved. */
function nextNumber(chits: Chit[]): number {
  return chits.reduce((max, chit) => Math.max(max, chit.number), 0) + 1
}

/** Returns every chit, newest first. Local mode until Supabase is added. */
export async function getChits(): Promise<Chit[]> {
  if (supabase) {
    const { data, error } = await supabase.from('chits').select('*').order('created_at', { ascending: false })
    if (error) fail(error, 'Could not load chits')
    return (data ?? []) as Chit[]
  }
  return readChits()
    .slice()
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
}

/** Saves a new chit on this phone. Audio, if any, is kept as a data URL. */
export async function createChit(input: ChitInput, audioBlob?: Blob): Promise<Chit> {
  if (supabase) {
    const audio_url = audioBlob ? await uploadAudio(supabase, audioBlob) : null
    // id, number, created_at and status are filled in by the database.
    const { data, error } = await supabase.from('chits').insert({ ...input, audio_url }).select().single()
    if (error) fail(error, 'Could not save chit')
    return data as Chit
  }
  const chits = readChits()
  const audio_url = audioBlob ? await blobToDataUrl(audioBlob) : null
  const chit: Chit = {
    id: crypto.randomUUID(),
    number: nextNumber(chits),
    created_at: new Date().toISOString(),
    help_type: input.help_type,
    source: input.source,
    language: input.language,
    elder_name: input.elder_name,
    area: input.area,
    phone: input.phone,
    time_slot: input.time_slot,
    note: input.note,
    original_text: input.original_text,
    english_text: input.english_text,
    audio_url,
    status: 'open',
    helper_name: null,
    accepted_at: null,
    done_at: null,
    thanks: 0,
    post_seconds: input.post_seconds,
    taps: input.taps,
    is_demo: false,
  }
  writeChits([...chits, chit])
  return chit
}

/** Updates one chit and returns the saved copy. */
export async function updateChit(id: string, changes: Partial<Chit>): Promise<Chit> {
  if (supabase) {
    const { data, error } = await supabase.from('chits').update(changes).eq('id', id).select().single()
    if (error) fail(error, 'Could not update chit')
    return data as Chit
  }
  const chits = readChits()
  const index = chits.findIndex((chit) => chit.id === id)
  if (index < 0) throw new Error('Chit not found')
  const current = chits[index]
  if (!current) throw new Error('Chit not found')
  const next: Chit = { ...current, ...changes, id: current.id }
  chits[index] = next
  writeChits(chits)
  return next
}

/** Deletes the six sample chits so only real requests are counted. */
export async function removeDemoChits(): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('chits').delete().eq('is_demo', true)
    if (error) fail(error, 'Could not remove demo chits')
    return
  }
  writeChits(readChits().filter((chit) => !chit.is_demo))
}

/** Returns every saved SUS score. */
export async function getSusScores(): Promise<SusScore[]> {
  if (supabase) {
    const { data, error } = await supabase.from('sus_scores').select('*').order('created_at')
    if (error) fail(error, 'Could not load SUS scores')
    return (data ?? []) as SusScore[]
  }
  return readScores()
}

/** Stores one SUS survey on this phone. */
export async function saveSusScore(input: SusInput): Promise<SusScore> {
  if (supabase) {
    const { data, error } = await supabase.from('sus_scores').insert(input).select().single()
    if (error) fail(error, 'Could not save SUS score')
    return data as SusScore
  }
  const scores = readScores()
  const score: SusScore = {
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    role: input.role,
    answers: input.answers,
    score: input.score,
  }
  localStorage.setItem(SUS_KEY, JSON.stringify([...scores, score]))
  return score
}
