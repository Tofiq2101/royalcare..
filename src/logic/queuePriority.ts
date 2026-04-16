/**
 * RoyalCore növbə prioritet sistemi (simulyasiya).
 * 1 — Təcili (ən yüksək)
 * 2 — Qazi / Veteran
 * 3 — Standart
 */

export type PatientPriority = "emergency" | "veteran" | "standard";

export type QueueEntry = {
  id: string;
  name: string;
  priority: PatientPriority;
  department: string;
  createdAt: number;
  ticket: string;
};

const RANK: Record<PatientPriority, number> = {
  emergency: 0,
  veteran: 1,
  standard: 2,
};

export function compareQueueEntries(a: QueueEntry, b: QueueEntry): number {
  const pr = RANK[a.priority] - RANK[b.priority];
  if (pr !== 0) return pr;
  return a.createdAt - b.createdAt;
}

export function sortQueue(entries: QueueEntry[]): QueueEntry[] {
  return [...entries].sort(compareQueueEntries);
}

export function nextTicketNumber(existing: QueueEntry[]): number {
  if (existing.length === 0) return 1;
  const nums = existing.map((e) => {
    const m = /^#?(\d+)$/.exec(e.ticket.trim());
    return m ? parseInt(m[1], 10) : 0;
  });
  return Math.max(0, ...nums) + 1;
}

export function formatTicket(n: number): string {
  return `#${String(n).padStart(3, "0")}`;
}

export function priorityLabel(p: PatientPriority): string {
  switch (p) {
    case "emergency":
      return "Təcili hal";
    case "veteran":
      return "Qazi / Veteran";
    default:
      return "Standart növbə";
  }
}

export function priorityBadgeClass(p: PatientPriority): string {
  switch (p) {
    case "emergency":
      return "bg-urgent text-white ring-1 ring-urgent/30";
    case "veteran":
      return "bg-honor-soft text-honor ring-1 ring-honor/25";
    default:
      return "bg-sea-50 text-sea-900 ring-1 ring-sea-200/80";
  }
}
