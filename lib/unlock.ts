export const DEFAULT_UNLOCK_AT = "2026-05-26T00:00:00+00:00";
export const DISPLAY_TIMEZONE = "Africa/Accra";

export type UnlockStatus = {
  unlocked: boolean;
  unlockAt: string;
  timezone: typeof DISPLAY_TIMEZONE;
};

export function resolveUnlockAt(value = process.env.UNLOCK_AT): string {
  return value || DEFAULT_UNLOCK_AT;
}

export function isUnlockedAt(now: Date, unlockAt: string): boolean {
  return now.getTime() >= new Date(unlockAt).getTime();
}

export function getUnlockStatus(now = new Date(), unlockAt = resolveUnlockAt()): UnlockStatus {
  return {
    unlocked: isUnlockedAt(now, unlockAt),
    unlockAt: new Date(unlockAt).toISOString(),
    timezone: DISPLAY_TIMEZONE
  };
}
