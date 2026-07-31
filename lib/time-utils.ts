// Reveal timestamp: 2 August 2026 00:00:00 IST (UTC+05:30)
// In UTC: 2026-08-01T18:30:00.000Z
export const REVEAL_DATE_IST = new Date("2026-08-01T18:30:00.000Z");

// Global date override for testing/simulation (null = use real system date)
let mockCurrentDate: Date | null = null;

export function setMockDate(date: Date | null) {
  mockCurrentDate = date;
}

export function getCurrentDate(): Date {
  return mockCurrentDate || new Date();
}

export function isRevealUnlocked(now: Date = getCurrentDate()): boolean {
  return now.getTime() >= REVEAL_DATE_IST.getTime();
}

export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isUnlocked: boolean;
  totalMilliseconds: number;
}

export function getTimeRemaining(now: Date = getCurrentDate()): TimeRemaining {
  const diff = REVEAL_DATE_IST.getTime() - now.getTime();

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isUnlocked: true,
      totalMilliseconds: 0,
    };
  }

  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return {
    days,
    hours,
    minutes,
    seconds,
    isUnlocked: false,
    totalMilliseconds: diff,
  };
}
