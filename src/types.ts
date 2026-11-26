export type HelpType = 'bill' | 'doctor' | 'medicine' | 'phone' | 'read' | 'errand' | 'chat' | 'escort' | 'speak'
export type Source = 'keypad' | 'voice' | 'text'
export type Status = 'open' | 'accepted' | 'done'

export interface Chit {
  id: string
  number: number
  created_at: string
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
  audio_url: string | null
  status: Status
  helper_name: string | null
  accepted_at: string | null
  done_at: string | null
  thanks: number
  post_seconds: number | null
  taps: number | null
  is_demo: boolean
}

export interface SusScore {
  id: string
  created_at: string
  role: string
  answers: number[]
  score: number
}
