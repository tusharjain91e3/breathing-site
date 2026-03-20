// lib/streak.ts
// Tracks a consecutive-day breathing streak in localStorage.
// A streak increments when the user completes a session on a new day following
// the previous session day. Breaks if a day is skipped.

const STREAK_KEY = 'breathing-streak';

interface StreakData {
  lastDate: string; // ISO date YYYY-MM-DD
  count: number;
}

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

/**
 * Records a completed session for today.
 * Returns the updated streak count.
 * Idempotent — calling multiple times on the same day returns the same count.
 */
export function recordSession(): number {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    const today = getToday();

    if (!raw) {
      const data: StreakData = { lastDate: today, count: 1 };
      localStorage.setItem(STREAK_KEY, JSON.stringify(data));
      return 1;
    }

    const data: StreakData = JSON.parse(raw);

    // Already recorded today — return existing count
    if (data.lastDate === today) return data.count;

    // Yesterday → increment; anything older → reset
    const newCount = data.lastDate === getYesterday() ? data.count + 1 : 1;
    const updated: StreakData = { lastDate: today, count: newCount };
    localStorage.setItem(STREAK_KEY, JSON.stringify(updated));
    return newCount;
  } catch {
    return 1; // localStorage unavailable (e.g., private browsing)
  }
}

/**
 * Returns the current streak count without recording a new session.
 * Returns 0 if no sessions recorded or streak is broken (gap > 1 day).
 */
export function getStreak(): number {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) return 0;
    const data: StreakData = JSON.parse(raw);
    const today = getToday();
    const yesterday = getYesterday();
    if (data.lastDate !== today && data.lastDate !== yesterday) return 0;
    return data.count;
  } catch {
    return 0;
  }
}
