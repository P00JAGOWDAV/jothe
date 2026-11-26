export type FestivalId = 'rajyotsava' | 'deepavali' | 'dasara' | 'sankranti' | 'ugadi'

export interface FestivalInfo {
  id: FestivalId
  greeting: string
  ranges: Array<[string, string]>
}

export const FESTIVALS: FestivalInfo[] = [
  {
    id: 'sankranti',
    greeting: 'ಮಕರ ಸಂಕ್ರಾಂತಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು · Happy Sankranti',
    ranges: [
      ['2026-01-14', '2026-01-15'],
      ['2027-01-14', '2027-01-15'],
    ],
  },
  {
    id: 'ugadi',
    greeting: 'ಯುಗಾದಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು · Happy Ugadi',
    ranges: [
      ['2026-03-19', '2026-03-20'], // VERIFY these dates with a calendar
      ['2027-04-07', '2027-04-08'], // VERIFY these dates with a calendar
    ],
  },
  {
    id: 'dasara',
    greeting: 'ದಸರಾ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು · Happy Dasara',
    ranges: [
      ['2026-10-11', '2026-10-20'], // VERIFY these dates with a calendar
      ['2027-10-01', '2027-10-10'], // VERIFY these dates with a calendar
    ],
  },
  {
    id: 'rajyotsava',
    greeting: 'ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವದ ಶುಭಾಶಯಗಳು · Happy Kannada Rajyotsava',
    ranges: [
      ['2026-11-01', '2026-11-01'],
      ['2027-11-01', '2027-11-01'],
    ],
  },
  {
    id: 'deepavali',
    greeting: 'ದೀಪಾವಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು · Happy Deepavali',
    ranges: [
      ['2026-11-07', '2026-11-10'], // VERIFY these dates with a calendar
      ['2027-10-28', '2027-10-31'], // VERIFY these dates with a calendar
    ],
  },
]

/** Formats a local Date into YYYY-MM-DD so festival date checks stay in local time. */
function localDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Picks the active festival from ?festival= override or today's calendar date. */
export function getActiveFestival(search: string, now = new Date()): FestivalInfo | null {
  const override = new URLSearchParams(search).get('festival')?.trim().toLowerCase()
  if (override) {
    const matched = FESTIVALS.find((festival) => festival.id === override)
    if (matched) return matched
  }

  const today = localDateString(now)
  return (
    FESTIVALS.find((festival) =>
      festival.ranges.some(([start, end]) => today >= start && today <= end),
    ) ?? null
  )
}

