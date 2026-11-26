import type { HelpType } from '../types.ts'

export type KeyAction = 'confirm' | 'speak' | 'elderline' | 'volunteer' | 'repeat'

export interface DialKey {
  digit: string
  id: string
  action: KeyAction
  helpType: HelpType | null
}

/** The twelve Dial Jothe keys, in keypad order. */
export const DIAL_KEYS: DialKey[] = [
  { digit: '1', id: 'bill', action: 'confirm', helpType: 'bill' },
  { digit: '2', id: 'doctor', action: 'confirm', helpType: 'doctor' },
  { digit: '3', id: 'medicine', action: 'confirm', helpType: 'medicine' },
  { digit: '4', id: 'phone', action: 'confirm', helpType: 'phone' },
  { digit: '5', id: 'read', action: 'confirm', helpType: 'read' },
  { digit: '6', id: 'errand', action: 'confirm', helpType: 'errand' },
  { digit: '7', id: 'chat', action: 'confirm', helpType: 'chat' },
  { digit: '8', id: 'escort', action: 'confirm', helpType: 'escort' },
  { digit: '9', id: 'speak', action: 'speak', helpType: 'speak' },
  { digit: '*', id: 'elderline', action: 'elderline', helpType: null },
  { digit: '0', id: 'volunteer', action: 'volunteer', helpType: null },
  { digit: '#', id: 'repeat', action: 'repeat', helpType: null },
]
