export interface SpeakLanguage {
  digit: string
  code: string
  nativeLabel: string
  promptTapMic: string
  promptReview: string
}

/** The six language keypad choices on /speak, in keypad order. */
export const SPEAK_LANGUAGES: SpeakLanguage[] = [
  {
    digit: '1',
    code: 'kn-IN',
    nativeLabel: 'ಕನ್ನಡ',
    promptTapMic: 'ಮೈಕ್ ಒತ್ತಿ, ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಹೇಳಿ',
    promptReview: 'ನಿಮ್ಮ ಮಾತುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಕಳುಹಿಸಿ ಒತ್ತಿ',
  },
  {
    digit: '2',
    code: 'en-IN',
    nativeLabel: 'English',
    promptTapMic: 'Tap the microphone and speak your problem',
    promptReview: 'Check your words and press send as chit',
  },
  {
    digit: '3',
    code: 'hi-IN',
    nativeLabel: 'हिन्दी',
    promptTapMic: 'माइक दबाएं और अपनी बात कहें',
    promptReview: 'अपने शब्द जांचें और भेजें दबाएं',
  },
  {
    digit: '4',
    code: 'ta-IN',
    nativeLabel: 'தமிழ்',
    promptTapMic: 'மைக்கை அழுத்தி உங்கள் பிரச்சனையை சொல்லுங்கள்',
    promptReview: 'உங்கள் வார்த்தைகளை சரிபார்த்து அனுப்புங்கள்',
  },
  {
    digit: '5',
    code: 'te-IN',
    nativeLabel: 'తెలుగు',
    promptTapMic: 'మైక్ నొక్కి మీ సమస్య చెప్పండి',
    promptReview: 'మీ మాటలు చూసి పంపండి నొక్కండి',
  },
  {
    digit: '6',
    code: 'ur-IN',
    nativeLabel: 'اردو',
    promptTapMic: 'مائیک دبائیں اور اپنا مسئلہ بتائیں',
    promptReview: 'اپنے الفاظ دیکھیں اور بھیجیں دبائیں',
  },
]

