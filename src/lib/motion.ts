/**
 * Shared motion timing. Every animation in the site reads from here so the
 * pace stays calm and consistent. Change values here, not in components.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as [number, number, number, number];

export const DURATION = {
  /** hover, press, small UI feedback */
  ui: 0.35,
  /** cards, text, section reveals */
  reveal: 0.9,
  /** hero entrance */
  hero: 1.1,
  /** route change */
  page: 0.5,
  /** number count-up */
  counter: 2.4,
} as const;

export const STAGGER = {
  list: 0.14,
  hero: 0.2,
} as const;

/** distance in px for fade-up reveals (kept small so it feels smooth, not jumpy) */
export const REVEAL_Y = 16;
