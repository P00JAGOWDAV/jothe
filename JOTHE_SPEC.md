# JOTHE (ಜೊತೆ) — Build Spec

Read this whole file before writing any code. Build ONLY the milestone you are asked for.

## 1. Product

Jothe ("together" in Kannada) is a neighbourhood help app for Bengaluru. Elders (60+) ask for small
everyday help; college students from the same area pick up the request ("chit"), call, visit and help.
Only the elder can confirm a chit is done.

Users:
- Elders: basic phones, weak eyesight, many cannot type. The FIRST screen is a phone-style keypad
  ("Dial Jothe") so they can ask for help by pressing one number, or speak their problem.
- Elders who can type: a simple "Write a chit" form.
- Student helpers: a Pinterest-style board of chits filtered by area.

College community project (VTU, 3rd sem). Students must be able to explain every file.

## 2. Tech and code rules

- Vite + React + TypeScript. Tailwind CSS v4 via `@tailwindcss/vite`. `motion` for animation
  (`import { motion } from "motion/react"`). `react-router-dom` for pages. `lucide-react` icons.
  `@supabase/supabase-js` for the database (Milestone 5).
- Do not add other UI libraries unless asked.
- Keep code simple: small components, short functions, TypeScript types, a one-line comment above
  each function explaining it in plain English for a student.
- Mobile-first (390px wide), also good on desktop. Tap targets at least 56px; keypad keys 88px+.
- Body text 18px minimum. Respect `prefers-reduced-motion` (wrap app in `<MotionConfig reducedMotion="user">`).
- All visible text comes from `src/i18n.ts` (English + Kannada).
- Never put secret keys in code; read from `import.meta.env`.

## 3. Look and feel: Pinterest-style, Karnataka culture

### Palette (add to `src/index.css` inside `@theme` as `--color-<name>`)

| Name | Hex | Use |
|---|---|---|
| silk | #7B1E3A | Mysore silk maroon: headings, primary buttons (white text), keypad digits |
| terracotta | #9C4A2F | Hampi terracotta: secondary buttons, links, icons |
| zari | #C9952B | gold: borders, dividers, washi tape. DECORATION ONLY, never text |
| turmeric | #E9A93A | Channapatna turmeric: "Speak" key, highlights (ink text on it) |
| leaf | #2F6B4F | Channapatna leaf green: confirm/send ✓, "Done" stamps (white text) |
| blush | #F1D9D3 | mallige blush: chit backgrounds, soft cards |
| stone | #EBDCCB | Hampi sandstone: help board background |
| jasmine | #FBF4E9 | page background |
| card | #FFFDF9 | white cards, inputs, keypad keys |
| ink | #2B1B17 | all body text |

All text/background pairs above pass WCAG AA (4.5:1). Cancel ✕ button uses silk with white text.
Avoid: purple/blue gradients, glassmorphism, emoji as icons, stock photos, tiny grey text.

### Fonts (Google Fonts link in `index.html`; add to `@theme` as `--font-*`)

- `--font-kannada`: "Noto Serif Kannada" (500, 700) — Kannada headings
- `--font-heading`: "Fraunces" (500, 700) — English headings
- `--font-body`: "Atkinson Hyperlegible" (400, 700), fallback "Noto Sans Kannada" — body, buttons, keypad
- `--font-hand`: "Caveat" (500) — the elder's note on chits

### Cultural motifs (draw as small inline SVG React components in `src/components/motifs/`)

- `IlkalBorder`: full-width 22px silk-maroon band with thin/thick zari stripes and softly shimmering turmeric diamonds across the top of every page.
- `NamaskaraHands`: two palms pressed together with upright fingers, visible thumbs, blush wrist cuffs, silk outline and card fill that bows gently every few seconds.
- `RangoliDivider`: symmetric dot-and-petal rangoli in terracotta/zari that draws itself (stroke-dashoffset) when scrolled into view.
- `ChannapatnaTop`: spinning-top toy in turmeric/silk/leaf stripes, used as the loading spinner.
- `WashiTape`: a strip on top of each chit; pattern alternates Ilkal-border stripes (silk/zari) and Kasuti cross-stitch (terracotta dots).

### Animations (lively but calm)

- Greeting cycles ನಮಸ್ಕಾರ → Namaskara → Welcome (fade/slide every 2.5s) beside NamaskaraHands.
- Keypad key: scale 0.95 on press, small bounce; reads its label aloud.
- After sending, the chit card "flies" up and lands with a little rotation.
- Help board cards fade/slide in with stagger; slight random tilt (-2° to 2°).
- Impact numbers count up.

## 4. Screens and routes

### `/` — Dial Jothe (home, keypad first)

Top: IlkalBorder, animated logo ("Jothe" / "ಜೊತೆ" one at a time), buttons for language (EN/ಕನ್ನಡ), A+ (bigger text, scale 1.15), and temple-bell chime toggle.
Greeting with NamaskaraHands. Subtitle: "Press a number for help" / "ಸಹಾಯಕ್ಕೆ ಒಂದು ಸಂಖ್ಯೆ ಒತ್ತಿ".
3×4 keypad (card fill, 2px zari border, radius 24px, digit in silk 44px bold, label 15px ink under it):

| Key | type id | English | Kannada | Action |
|---|---|---|---|---|
| 1 | bill | Pay a bill | ಬಿಲ್ ಪಾವತಿ | confirm → chit |
| 2 | doctor | Doctor | ವೈದ್ಯರ ಭೇಟಿ | confirm → chit |
| 3 | medicine | Medicines | ಔಷಧಿ | confirm → chit |
| 4 | phone | Phone / UPI help | ಫೋನ್ / UPI ಸಹಾಯ | confirm → chit |
| 5 | read | Read a letter | ಪತ್ರ ಓದುವುದು | confirm → chit |
| 6 | errand | Groceries / errand | ದಿನಸಿ / ಕೆಲಸ | confirm → chit |
| 7 | chat | Just a chat | ಮಾತುಕತೆ | confirm → chit |
| 8 | escort | Go with me | ನನ್ನ ಜೊತೆ ಬನ್ನಿ | confirm → chit |
| 9 | speak | Speak your problem | ಮಾತನಾಡಿ | go to Speak flow (key filled turmeric) |
| * | elderline | Elder Line 14567 | ಎಲ್ಡರ್ ಲೈನ್ | `tel:14567` (key filled blush) |
| 0 | volunteer | Call a volunteer | ಸ್ವಯಂಸೇವಕ | `tel:` + `VITE_VOLUNTEER_PHONE` (key filled leaf, white text) |
| # | repeat | Repeat | ಮತ್ತೆ ಕೇಳಿ | read the screen aloud again |

Also works with the physical keyboard (0-9, *, #). On each press: `navigator.vibrate?.(30)` and speak
the label with `speechSynthesis` (lang `kn-IN` when Kannada, else `en-IN`, rate 0.9; fail silently).

Below keypad: pill button "Write a chit instead" → `/write`; link "I can help (students) →" → `/board`.

Confirm screen (same route, state change): big card with the help icon, "You pressed 1: Pay a bill",
two round 88px buttons: green ✓ (leaf) "Send" and red ✕ (silk) "Back". Spoken aloud.

First-time profile: if no saved profile, before sending show a short form "Fill once (a family member
or volunteer can help)": name, area (suggest Jayanagar, Basavanagudi, Malleswaram, Rajajinagar,
JP Nagar, Banashankari), phone (10 digits). Save to localStorage `jothe-profile`. Never ask again.

Success screen: the chit card flies onto a mini board; "Your chit is on the board. A helper will call
you before coming." / "ನಿಮ್ಮ ಚೀಟಿ ಫಲಕದಲ್ಲಿದೆ. ಸಹಾಯಕರು ಬರುವ ಮೊದಲು ಕರೆ ಮಾಡುತ್ತಾರೆ." Button "Back to keypad".

### `/speak` — Speak your problem

Step 1: language keypad: 1 ಕನ್ನಡ (kn-IN), 2 English (en-IN), 3 हिन्दी (hi-IN), 4 தமிழ் (ta-IN),
5 తెలుగు (te-IN), 6 اردو (ur-IN). ✕ goes back.
Step 2: one huge round mic button (turmeric). Tap to start, tap to stop (max 60 s, timer shown).
- Record audio with `MediaRecorder` (always — this is the backup).
- At the same time, if `window.SpeechRecognition || window.webkitSpeechRecognition` exists, transcribe
  live with the chosen language (interimResults on) and show the words big on screen.
- If speech recognition is not supported, show "Your voice will be sent as a recording."
Step 3: show transcript (editable), a Play button for the recording, and one big green ✓ "Send as chit".
Chit gets type `speak`, `source: 'voice'`, `language`, `original_text`, `audio` (see data).
Translation to English is a later milestone; leave `english_text` null for now.

### `/write` — Write a chit (for elders who can type)

6 picture cards (lucide icons) for types 1–8 except speak, then name, area, phone, time slot
(Morning / Afternoon / Evening buttons), optional note (max 160 chars). Prefill from profile.
Friendly validation messages in both languages. Send → same success screen. `source: 'text'`.

### `/board` — Help board (students)

Header: helper name (saved in localStorage `jothe-helper`), area filter, status filter
(Waiting / Being helped / Done / All; default Waiting), Refresh button.
Background stone. Pinterest masonry using CSS columns (1 col <600px, 2 cols, 3 cols ≥1000px).
ChitCard: card/blush paper, WashiTape on top, slight tilt, chit number "#014", time ago, help type icon
+ label, the note or transcript in Caveat font, language badge for voice chits, an `<audio controls>`
for voice chits, elder name · area · time slot, status stamp (rubber-stamp style).
Actions by status:
- open → "I'll do this" (needs helper name) → status accepted, helper_name, accepted_at.
- accepted → shows phone as `tel:` link, "Elder says it's done" (done, done_at), "Can't go" (back to open).
- done → 1–3 heart buttons to save `thanks`.
Loading: ChannapatnaTop. Empty state: friendly message + RangoliDivider.

### `/impact` — Is Jothe working?

Count-up metric tiles (exclude `is_demo`): total chits, % done, number of helpers, median seconds to
post, median taps, median minutes until accepted, average SUS, % chits from keypad/voice/text.
Bars of chits by type (divs with % width). "Old way, minutes" input (localStorage) → improvement %
= (baseline − median wait) / baseline × 100.
SUS survey: role select (Elder / Student helper / Family) + 10 standard SUS statements, 1–5 buttons.
Score: odd items (s−1), even items (5−s), sum × 2.5. Labels: ≥85.5 Excellent, ≥71.4 Good, ≥50.9 OK,
else Poor. Save. Buttons "Download chits CSV" and "Download SUS CSV". Put median/SUS math in `src/lib/stats.ts`.

### `/about`

Why Jothe (HelpAge India 2025: only 41% of elders own smartphones; 5% use online services),
how a chit travels, safety rules (verified college students, visits in pairs, no cash handling,
Elder Line 14567 for serious issues, 112 for emergencies), team placeholders (4 names + roles).

### Layout on every page

IlkalBorder, header (animated logo, nav: Dial · Write · Board · Impact · About, language, A+, bell toggle), footer:
"Emergency, pension or legal trouble? Call Elder Line 14567 (8 am–8 pm)." + "A community project by
3rd semester students of [College]."

## 5. Data

`src/types.ts`:

```ts
export type HelpType = 'bill'|'doctor'|'medicine'|'phone'|'read'|'errand'|'chat'|'escort'|'speak';
export type Source = 'keypad'|'voice'|'text';
export type Status = 'open'|'accepted'|'done';
export interface Chit {
  id: string; number: number; created_at: string;
  help_type: HelpType; source: Source; language: string | null;
  elder_name: string; area: string; phone: string | null; time_slot: string | null;
  note: string | null; original_text: string | null; english_text: string | null;
  audio_url: string | null;
  status: Status; helper_name: string | null; accepted_at: string | null; done_at: string | null;
  thanks: number; post_seconds: number | null; taps: number | null; is_demo: boolean;
}
export interface SusScore { id: string; created_at: string; role: string; answers: number[]; score: number; }
```

`src/lib/api.ts` exposes: `getChits()`, `createChit(input, audioBlob?)`, `updateChit(id, changes)`,
`getSusScores()`, `saveSusScore(input)`.
- If `VITE_SUPABASE_URL` is missing → LOCAL MODE: store in localStorage (`jothe-chits`, `jothe-sus`);
  audio stored as a data URL (recordings are max 60 s). Seed 6 demo chits (`is_demo: true`) on first run,
  in Basavanagudi, Jayanagar, Malleswaram, Rajajinagar, JP Nagar, including one voice chit in Kannada.
- If set → SUPABASE MODE (Milestone 5): tables `chits`, `sus_scores`; audio uploaded to Storage bucket
  `voice` and its public URL saved in `audio_url`.
Show a small "Demo data" note with a "Remove demo chits" button on the board when demo chits exist.

Measurement: start a timer and tap counter when the elder lands on `/` or `/write`; save
`post_seconds` and `taps` with each chit.

## 6. Milestones

1. **Foundation + Dial Jothe**: Tailwind setup in `vite.config.ts` and `src/index.css` (@theme palette
   + fonts), fonts in `index.html`, router with all routes (placeholder pages), Layout (garland, header,
   footer), `i18n.ts` + `AppSettings` context (language, bigText in localStorage), `speak()` helper,
   motifs IlkalBorder + NamaskaraHands, the full keypad, confirm, first-time profile, success screen,
   `types.ts` + `api.ts` in LOCAL MODE.
2. **Speak flow** (`/speak`).
3. **Write a chit + Help board** (`/write`, `/board`, ChitCard, WashiTape, ChannapatnaTop, RangoliDivider).
4. **Impact + About**.
5. **Supabase mode** in `api.ts` (keep local mode as fallback).
6. **Polish**: check every page at 360/390/768/1440px, contrast, keyboard focus, animations, no console errors.

After each milestone: list the files you created/changed and one sentence on what each does.

## 7. Design additions

1. **IlkalBorder (`src/components/motifs/IlkalBorder.tsx`)**: replaces `JasmineGarland` on every page with a full-width ~22px silk-maroon (`#7B1E3A`) band, thin top and thicker bottom zari (`#C9952B`) stripes, and an SVG `<pattern>` row of turmeric (`#E9A93A`) diamonds that shimmer over a 3 s cycle (static under `prefers-reduced-motion`).
2. **Animated Logo (`src/components/Logo.tsx`)**: replaces side-by-side "Jothe ಜೊತೆ" with a single-spot SVG logo (`aria-label="Jothe"`) on a 10 s loop: 0–1.6 s draws "Jothe" (Fraunces) stroke in silk, fills silk, pops zari rangoli dots, holds until 4.2 s, fades out by 4.8 s; 5–6.6 s draws "ಜೊತೆ" (Noto Serif Kannada) the same way, fills, pops zari dots, holds, fades out by 9.8 s. Under `prefers-reduced-motion`, shows only static filled "Jothe".
3. **People of Jothe (`src/components/PeopleOfJothe.tsx`)**: flat Pinterest-style SVG illustrations shown in row 2 beside the keypad on screens `>= 1024px` while keeping the keypad centered across all three rows: left ("our elders" in Caveat, terracotta) shows an ajji in a silk-maroon saree with zari border, white hair bun, and round glasses nodding gently plus an ajja in a blush kurta tapping his walking stick over a blush (`#F1D9D3`) organic blob and Hampi stone (`#C8A27C`) mandapa arch; right ("our helpers") shows two college students (one in turmeric, one in leaf green with a backpack) waving every few seconds over a stone (`#EBDCCB`) organic blob and matching Hampi stone arch. Both groups share the same size and stone ground baseline; motion stops under `prefers-reduced-motion`.
4. **Elder quotes (`src/components/ElderQuote.tsx`)**: rotating bilingual quotes in Caveat (`ink` colour) with small decorative zari dots before and after, cycling every 8 s with a fade; placed in row 3 under the elders scene on desktop and below the keypad on phones.
5. **NamaskaraHands (`src/components/motifs/NamaskaraHands.tsx`)**: redrawn as two clear palms pressed together with upright fingers, visible thumbs, blush wrist cuffs, silk outline, card fill, and gentle bow.
6. **Temple-bell chime (`src/lib/bell.ts`)**: Web Audio API soft bell built from 3 decaying sine partials (~880, 1320, 2210 Hz, ~1.6 s, low volume) played when a chit is sent; OFF by default, toggled via a `Bell` / `BellOff` button in the header and saved in `localStorage` as `"jothe-bell"`.
7. **Festival mode (`src/lib/festivals.ts`, `src/components/FestivalDecor.tsx`)**: shows a bilingual greeting pill under the header and non-interactive (`pointer-events: none`) seasonal decorations placed below `IlkalBorder` (or along the bottom for Deepavali) only during 2026–2027 ranges for Kannada Rajyotsava, Deepavali, Mysuru Dasara, Makara Sankranti, and Ugadi, or when forced with `?festival=rajyotsava|deepavali|dasara|sankranti|ugadi`.
8. **Did you know card (`src/components/DidYouKnow.tsx`)**: tilted (`2deg`) white Pinterest card with Ilkal washi tape on top, sentence-case `"Did you know?"` / `"ನಿಮಗೆ ಗೊತ್ತೆ?"` label, and a gentle bob in row 1 of the left desktop column (hidden on phones), rotating four bilingual HelpAge India / Jothe facts in Caveat every 6 s.
9. **Chit journey strip (`src/components/ChitJourney.tsx`)**: white card with a stone border showing three steps (`Write`, `Pick up`, `Done & thanks`) joined by dotted zari lines and a dot traveling across every 4 s; placed in row 1 of the right desktop column and below the quote on phones.
10. **Channapatna top toy (`src/components/motifs/ChannapatnaTop.tsx`, `src/components/ChannapatnaToy.tsx`)**: ~48px spinning-top button (`aria-label="Channapatna toy"`) centered under the helpers in row 3 of the right desktop column that spins slowly at rest and, on click/tap, spins fast for 1 s, bursts 9 jasmine petals and turmeric/silk dots, and pops up `"ಧನ್ಯವಾದ! · Thank you!"` in Caveat for 2 s (only showing the text under `prefers-reduced-motion`).
11. **Nav link focus styling (`src/components/Layout.tsx`, `src/index.css`)**: mouse clicks leave no outline (`:focus:not(:focus-visible)`), while keyboard focus shows a rounded 2px zari (`#C9952B`) outline with 4px offset (`:focus-visible`).
