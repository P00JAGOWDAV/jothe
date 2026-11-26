/** Middle value of a list (half the values are below it). Returns null for an empty list. */
export function median(values: number[]): number | null {
  if (values.length === 0) return null
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  const upper = sorted[mid] ?? 0
  const lower = sorted[mid - 1] ?? upper
  return sorted.length % 2 === 1 ? upper : (lower + upper) / 2
}

/** Plain average. Returns null for an empty list. */
export function average(values: number[]): number | null {
  if (values.length === 0) return null
  return values.reduce((sum, value) => sum + value, 0) / values.length
}

/**
 * Standard System Usability Scale score (0–100) from ten answers of 1–5.
 * Odd statements are positive: score − 1. Even statements are negative: 5 − score.
 * The total (0–40) is multiplied by 2.5.
 */
export function susScore(answers: number[]): number {
  const total = answers.reduce((sum, answer, index) => sum + (index % 2 === 0 ? answer - 1 : 5 - answer), 0)
  return total * 2.5
}

/** Word for a SUS score (adjective scale; 68 is the usual average for websites). */
export function susLabel(score: number): 'excellent' | 'good' | 'ok' | 'poor' {
  if (score >= 85.5) return 'excellent'
  if (score >= 71.4) return 'good'
  if (score >= 50.9) return 'ok'
  return 'poor'
}

/** How much faster help arrives than the old way, in percent. */
export function improvementPercent(baselineMinutes: number, jotheMinutes: number): number {
  return ((baselineMinutes - jotheMinutes) / baselineMinutes) * 100
}

/** Turns rows into CSV text that Excel and Google Sheets can open. */
export function toCsv(rows: Array<Record<string, unknown>>, columns: string[]): string {
  const cell = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`
  return [columns.join(','), ...rows.map((row) => columns.map((column) => cell(row[column])).join(','))].join('\n')
}

/** Saves text as a .csv file in the Downloads folder. */
export function downloadCsv(fileName: string, csv: string) {
  // The ﻿ mark tells Excel the file is UTF-8, so Kannada letters show correctly.
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
