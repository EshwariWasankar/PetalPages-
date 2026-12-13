/** Emotional vocabulary + mascot expression semantics (PRODUCT_SPEC §39, §10). */

export type EmotionCategory =
  | 'neutral'
  | 'happiness'
  | 'excitement'
  | 'contentment'
  | 'pride'
  | 'sadness'
  | 'anxiety'
  | 'frustration'
  | 'anger'
  | 'nostalgia'
  | 'loneliness'
  | 'tiredness'
  | 'surprise'
  | 'affection'
  | 'hope'
  | 'confusion';

export const EMOTION_CATEGORIES: EmotionCategory[] = [
  'neutral', 'happiness', 'excitement', 'contentment', 'pride', 'sadness',
  'anxiety', 'frustration', 'anger', 'nostalgia', 'loneliness',
  'tiredness', 'surprise', 'affection', 'hope', 'confusion',
];

/** The 16 provided mascot expressions. */
export type MascotExpression =
  | 'angry'
  | 'anxious'
  | 'concerned'
  | 'curious'
  | 'excited'
  | 'frustrated'
  | 'happy'
  | 'laughing'
  | 'neutral-listening'
  | 'pissed'
  | 'proud'
  | 'shock'
  | 'side-peeking'
  | 'sleepy'
  | 'welcome-peeking'
  | 'wink';

export const MASCOT_EXPRESSIONS: MascotExpression[] = [
  'neutral-listening', 'happy', 'excited', 'proud', 'laughing', 'concerned',
  'anxious', 'curious', 'frustrated', 'angry', 'pissed', 'shock', 'sleepy',
  'wink', 'welcome-peeking', 'side-peeking',
];

/**
 * Suggested companion expression per emotion — a *suggestion only*.
 * The deterministic companion controller (Phase 5/6) decides what is shown;
 * this map is NOT a one-to-one emotion→image final behavior.
 */
export const SUGGESTED_EXPRESSION: Record<EmotionCategory, MascotExpression> = {
  neutral: 'neutral-listening',
  happiness: 'happy',
  excitement: 'excited',
  contentment: 'happy',
  pride: 'proud',
  sadness: 'concerned',
  anxiety: 'neutral-listening',
  frustration: 'frustrated',
  anger: 'concerned',
  nostalgia: 'curious',
  loneliness: 'concerned',
  tiredness: 'sleepy',
  surprise: 'shock',
  affection: 'wink',
  hope: 'curious',
  confusion: 'neutral-listening',
};
