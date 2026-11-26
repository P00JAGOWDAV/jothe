export type Lang = 'en' | 'kn'

const copy = {
  en: {
    logoEn: 'Jothe',
    logoKn: 'ಜೊತೆ',
    navLabel: 'Pages',
    navDial: 'Dial',
    navWrite: 'Write',
    navBoard: 'Board',
    navImpact: 'Impact',
    navAbout: 'About',
    langGroup: 'Language',
    langEn: 'EN',
    langKn: 'ಕನ್ನಡ',
    bigger: 'A+',
    biggerLabel: 'Bigger text',
    bellLabel: 'Temple bell sound',
    eldersLabel: 'our elders',
    helpersLabel: 'our helpers',
    quote1: 'They held our hands once. Now we hold theirs.',
    quote2: "Our elders built this street. Now it's our turn to walk with them.",
    quote3: "They gave us their whole lives. Let's give them some of our time.",
    didYouKnow: 'Did you know?',
    fact1: 'Elder Line 14567 is a free government helpline for senior citizens.',
    fact2: 'Only 41% of elders own a smartphone (HelpAge India, 2025).',
    fact3: '71% of elders use basic phones (HelpAge India, 2025).',
    fact4: "With Jothe, you don't need to type. Just press a number.",
    journeyCaption: 'How a chit travels',
    journeyWrite: 'Write',
    journeyPickup: 'Pick up',
    journeyDone: 'Done & thanks',
    channapatnaLabel: 'Channapatna toy',
    greet1: 'ನಮಸ್ಕಾರ',
    greet2: 'Namaskara',
    greet3: 'Welcome',
    subtitle: 'Press a number for help',
    keyBill: 'Pay a bill',
    keyDoctor: 'Doctor',
    keyMedicine: 'Medicines',
    keyPhone: 'Phone / UPI help',
    keyRead: 'Read a letter',
    keyErrand: 'Groceries / errand',
    keyChat: 'Just a chat',
    keyEscort: 'Go with me',
    keySpeak: 'Speak your problem',
    keyElder: 'Elder Line 14567',
    keyVolunteer: 'Call a volunteer',
    keyRepeat: 'Repeat',
    writeInstead: 'Write a chit instead',
    students: 'I can help (students) →',
    pressed: 'You pressed {digit}: {label}',
    send: 'Send',
    back: 'Back',
    profileTitle: 'Fill once (a family member or volunteer can help)',
    name: 'Name',
    area: 'Area',
    areaOr: 'Or type your area',
    phone: 'Phone',
    saveSend: 'Save and send',
    errName: 'Please type a name.',
    errArea: 'Please choose an area.',
    errPhone: 'Phone number needs 10 digits.',
    errSave: 'The chit could not be saved. Please try again.',
    noVolunteer: 'The volunteer phone number is not set up yet.',
    success: 'Your chit is on the board. A helper will call you before coming.',
    backKeypad: 'Back to keypad',
    footerBefore: 'Emergency, pension or legal trouble? Call Elder Line ',
    footerPhone: '14567',
    footerAfter: ' (8 am–8 pm).',
    footerTeam: 'A community project by 3rd semester students of [College].',
    soon: 'This screen comes in a later step.',
    pageSpeak: 'Speak your problem',
    pageWrite: 'Write a chit',
    pageBoard: 'Help board',
    pageImpact: 'Is Jothe working?',
    pageAbout: 'About Jothe',
  },
  kn: {
    logoEn: 'Jothe',
    logoKn: 'ಜೊತೆ',
    navLabel: 'ಪುಟಗಳು',
    navDial: 'ಡಯಲ್',
    navWrite: 'ಬರೆಯಿರಿ',
    navBoard: 'ಫಲಕ',
    navImpact: 'ಫಲಿತಾಂಶ',
    navAbout: 'ಬಗ್ಗೆ',
    langGroup: 'ಭಾಷೆ',
    langEn: 'EN',
    langKn: 'ಕನ್ನಡ',
    bigger: 'A+',
    biggerLabel: 'ದೊಡ್ಡ ಅಕ್ಷರ',
    bellLabel: 'ಗಂಟೆಯ ಶಬ್ದ',
    eldersLabel: 'ನಮ್ಮ ಹಿರಿಯರು',
    helpersLabel: 'ನಮ್ಮ ಸಹಾಯಕರು',
    quote1: 'ಒಮ್ಮೆ ಅವರು ನಮ್ಮ ಕೈ ಹಿಡಿದರು, ಈಗ ನಾವು ಅವರ ಕೈ ಹಿಡಿಯೋಣ.',
    quote2: 'ನಮ್ಮ ಹಿರಿಯರು ಈ ಬೀದಿಯನ್ನು ಕಟ್ಟಿದರು. ಈಗ ಅವರ ಜೊತೆ ನಡೆಯುವ ಸರದಿ ನಮ್ಮದು.',
    quote3: 'ಅವರು ನಮಗಾಗಿ ತಮ್ಮ ಜೀವನ ಕೊಟ್ಟರು; ನಾವು ಅವರಿಗೆ ನಮ್ಮ ಸಮಯ ಕೊಡೋಣ.',
    didYouKnow: 'ನಿಮಗೆ ಗೊತ್ತೆ?',
    fact1: 'ಎಲ್ಡರ್ ಲೈನ್ 14567 ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಉಚಿತ ಸರ್ಕಾರಿ ಸಹಾಯವಾಣಿ.',
    fact2: 'ಕೇವಲ 41% ಹಿರಿಯರ ಬಳಿ ಸ್ಮಾರ್ಟ್ಫೋನ್ ಇದೆ (ಹೆಲ್ಪ್ಏಜ್ ಇಂಡಿಯಾ, 2025).',
    fact3: '71% ಹಿರಿಯರು ಸಾಮಾನ್ಯ ಫೋನ್ ಬಳಸುತ್ತಾರೆ (ಹೆಲ್ಪ್ಏಜ್ ಇಂಡಿಯಾ, 2025).',
    fact4: 'ಜೊತೆಯಲ್ಲಿ ಟೈಪ್ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ. ಒಂದು ಸಂಖ್ಯೆ ಒತ್ತಿ ಸಾಕು.',
    journeyCaption: 'ಚೀಟಿ ಹೇಗೆ ಸಾಗುತ್ತದೆ',
    journeyWrite: 'ಬರೆಯಿರಿ',
    journeyPickup: 'ತೆಗೆದುಕೊಳ್ಳಿ',
    journeyDone: 'ಮುಗಿಯಿತು',
    channapatnaLabel: 'ಚನ್ನಪಟ್ಟಣದ ಬೊಂಬೆ',
    greet1: 'ನಮಸ್ಕಾರ',
    greet2: 'Namaskara',
    greet3: 'Welcome',
    subtitle: 'ಸಹಾಯಕ್ಕೆ ಒಂದು ಸಂಖ್ಯೆ ಒತ್ತಿ',
    keyBill: 'ಬಿಲ್ ಪಾವತಿ',
    keyDoctor: 'ವೈದ್ಯರ ಭೇಟಿ',
    keyMedicine: 'ಔಷಧಿ',
    keyPhone: 'ಫೋನ್ / UPI ಸಹಾಯ',
    keyRead: 'ಪತ್ರ ಓದುವುದು',
    keyErrand: 'ದಿನಸಿ / ಕೆಲಸ',
    keyChat: 'ಮಾತುಕತೆ',
    keyEscort: 'ನನ್ನ ಜೊತೆ ಬನ್ನಿ',
    keySpeak: 'ಮಾತನಾಡಿ',
    keyElder: 'ಎಲ್ಡರ್ ಲೈನ್',
    keyVolunteer: 'ಸ್ವಯಂಸೇವಕ',
    keyRepeat: 'ಮತ್ತೆ ಕೇಳಿ',
    writeInstead: 'ಬದಲಿಗೆ ಚೀಟಿ ಬರೆಯಿರಿ',
    students: 'ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ (ವಿದ್ಯಾರ್ಥಿಗಳು) →',
    pressed: 'ನೀವು {digit} ಒತ್ತಿದ್ದೀರಿ: {label}',
    send: 'ಕಳುಹಿಸಿ',
    back: 'ಹಿಂದೆ',
    profileTitle: 'ಒಮ್ಮೆ ತುಂಬಿ (ಕುಟುಂಬದವರು ಅಥವಾ ಸ್ವಯಂಸೇವಕರು ಸಹಾಯ ಮಾಡಬಹುದು)',
    name: 'ಹೆಸರು',
    area: 'ಪ್ರದೇಶ',
    areaOr: 'ಅಥವಾ ನಿಮ್ಮ ಪ್ರದೇಶ ಬರೆಯಿರಿ',
    phone: 'ಫೋನ್',
    saveSend: 'ಉಳಿಸಿ, ಕಳುಹಿಸಿ',
    errName: 'ದಯವಿಟ್ಟು ಹೆಸರು ಬರೆಯಿರಿ.',
    errArea: 'ದಯವಿಟ್ಟು ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    errPhone: 'ಫೋನ್ ಸಂಖ್ಯೆ 10 ಅಂಕಿಗಳಾಗಿರಬೇಕು.',
    errSave: 'ಚೀಟಿ ಉಳಿಸಲು ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    noVolunteer: 'ಸ್ವಯಂಸೇವಕರ ಫೋನ್ ಸಂಖ್ಯೆ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ.',
    success: 'ನಿಮ್ಮ ಚೀಟಿ ಫಲಕದಲ್ಲಿದೆ. ಸಹಾಯಕರು ಬರುವ ಮೊದಲು ಕರೆ ಮಾಡುತ್ತಾರೆ.',
    backKeypad: 'ಕೀಪ್ಯಾಡ್‌ಗೆ ಹಿಂದಿರುಗಿ',
    footerBefore: 'ತುರ್ತು, ಪಿಂಚಣಿ ಅಥವಾ ಕಾನೂನು ತೊಂದರೆಯೇ? ಎಲ್ಡರ್ ಲೈನ್ ',
    footerPhone: '14567',
    footerAfter: ' ಗೆ ಕರೆ ಮಾಡಿ (ಬೆಳಿಗ್ಗೆ 8–ರಾತ್ರಿ 8).',
    footerTeam: '[College] ನ 3ನೇ ಸೆಮಿಸ್ಟರ್ ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮುದಾಯ ಯೋಜನೆ.',
    soon: 'ಈ ಪರದೆ ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಬರುತ್ತದೆ.',
    pageSpeak: 'ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಹೇಳಿ',
    pageWrite: 'ಚೀಟಿ ಬರೆಯಿರಿ',
    pageBoard: 'ಸಹಾಯ ಫಲಕ',
    pageImpact: 'ಜೊತೆ ಕೆಲಸ ಮಾಡುತ್ತಿದೆಯೇ?',
    pageAbout: 'ಜೊತೆ ಬಗ್ಗೆ',
  },
} as const

export type CopyKey = keyof typeof copy.en

const keyCopy = {
  bill: 'keyBill',
  doctor: 'keyDoctor',
  medicine: 'keyMedicine',
  phone: 'keyPhone',
  read: 'keyRead',
  errand: 'keyErrand',
  chat: 'keyChat',
  escort: 'keyEscort',
  speak: 'keySpeak',
  elderline: 'keyElder',
  volunteer: 'keyVolunteer',
  repeat: 'keyRepeat',
} as const

export const GREETING_KEYS = ['greet1', 'greet2', 'greet3'] as const
export const QUOTE_KEYS = ['quote1', 'quote2', 'quote3'] as const
export const FACT_KEYS = ['fact1', 'fact2', 'fact3', 'fact4'] as const

export const AREAS = [
  { value: 'Jayanagar', en: 'Jayanagar', kn: 'ಜಯನಗರ' },
  { value: 'Basavanagudi', en: 'Basavanagudi', kn: 'ಬಸವನಗುಡಿ' },
  { value: 'Malleswaram', en: 'Malleswaram', kn: 'ಮಲ್ಲೇಶ್ವರಂ' },
  { value: 'Rajajinagar', en: 'Rajajinagar', kn: 'ರಾಜಾಜಿನಗರ' },
  { value: 'JP Nagar', en: 'JP Nagar', kn: 'ಜೆಪಿ ನಗರ' },
  { value: 'Banashankari', en: 'Banashankari', kn: 'ಬನಶಂಕರಿ' },
] as const

/** Returns one piece of visible text in the chosen language. */
export function t(lang: Lang, key: CopyKey): string {
  return copy[lang][key]
}

/** Swaps {digit} style markers inside a sentence. */
export function fill(sentence: string, values: Record<string, string>): string {
  return sentence.replace(/\{(\w+)\}/g, (_, name: string) => values[name] ?? '')
}

/** Picks the heading font: Kannada serif or Fraunces. */
export function headingClass(lang: Lang): string {
  return lang === 'kn' ? 'font-kannada' : 'font-heading'
}

/** Words printed under one keypad digit. */
export function keyLabel(lang: Lang, id: string): string {
  const key = keyCopy[id as keyof typeof keyCopy]
  return t(lang, key)
}

/** Shows a saved area name in the current language. */
export function areaLabel(lang: Lang, value: string): string {
  const found = AREAS.find((area) => area.value === value)
  if (!found) return value
  return lang === 'kn' ? found.kn : found.en
}
