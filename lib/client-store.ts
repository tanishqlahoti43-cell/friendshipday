const SUBMITTED_TARGETS_KEY = "friendship-day-submitted-targets";

export function getSubmittedTargetIdsLocal(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(SUBMITTED_TARGETS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function markTargetAsSubmitted(targetId: string): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getSubmittedTargetIdsLocal();
    if (!existing.includes(targetId)) {
      const updated = [...existing, targetId];
      localStorage.setItem(SUBMITTED_TARGETS_KEY, JSON.stringify(updated));
    }
  } catch (error) {
    console.error("Failed to update submitted target IDs in localStorage:", error);
  }
}

export function hasSubmittedForTargetLocal(targetId: string): boolean {
  return getSubmittedTargetIdsLocal().includes(targetId);
}
