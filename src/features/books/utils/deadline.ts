import type { Book } from "@/features/books/types/book";

/** Deadlines within this many days (including overdue) need attention. */
export const NEEDS_ATTENTION_DAYS = 3;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/** Calendar-day difference between the deadline and `now`, DST-safe. */
export function getDaysUntilDeadline(
  deadline: string | null | undefined,
  now: Date = new Date(),
): number {
  if (!deadline) {
    return Number.POSITIVE_INFINITY;
  }
  const due = new Date(deadline);
  if (Number.isNaN(due.getTime())) {
    return Number.POSITIVE_INFINITY;
  }

  return Math.round((startOfDay(due) - startOfDay(now)) / MS_PER_DAY);
}

export type DeadlineStatus = "overdue" | "attention" | "upcoming" | "none";

export function getDeadlineStatus(
  deadline: string | null | undefined,
  now: Date = new Date(),
): DeadlineStatus {
  if (!deadline) {
    return "none";
  }

  const days = getDaysUntilDeadline(deadline, now);
  if (days < 0) {
    return "overdue";
  }
  if (days <= NEEDS_ATTENTION_DAYS) {
    return "attention";
  }
  return "upcoming";
}

export function needsAttention(
  deadline: string | null | undefined,
  now: Date = new Date(),
): boolean {
  const status = getDeadlineStatus(deadline, now);
  return status === "overdue" || status === "attention";
}

export function formatDueDate(deadline: string | null | undefined): string {
  if (!deadline) {
    return "No deadline";
  }
  const due = new Date(deadline);
  if (Number.isNaN(due.getTime())) {
    return "No deadline";
  }

  return `Due ${due.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })}`;
}

export function formatDaysRemaining(
  deadline: string | null | undefined,
  now: Date = new Date(),
): string {
  const days = getDaysUntilDeadline(deadline, now);
  if (!Number.isFinite(days)) {
    return "No deadline";
  }
  if (days < 0) {
    const overdue = Math.abs(days);
    return `Overdue by ${overdue} ${overdue === 1 ? "day" : "days"}`;
  }
  if (days === 0) {
    return "Today";
  }
  if (days === 1) {
    return "Tomorrow";
  }
  return `${days} days left`;
}

/** Pages to read per day to finish by the deadline; null when there is none. */
export function getPagesPerDay(
  book: Pick<Book, "totalPages" | "currentPage" | "deadline">,
  now: Date = new Date(),
): number | null {
  const days = getDaysUntilDeadline(book.deadline, now);
  if (!Number.isFinite(days)) {
    return null;
  }

  const remainingPages = Math.max(
    book.totalPages - (book.currentPage ?? 0),
    0,
  );
  const daysLeft = Math.max(days, 1);
  return Math.ceil(remainingPages / daysLeft);
}

export function partitionBooksByDeadline(
  books: Book[],
  now: Date = new Date(),
): { attention: Book[]; reading: Book[]; noDeadline: Book[] } {
  const attention: Book[] = [];
  const reading: Book[] = [];
  const noDeadline: Book[] = [];

  for (const book of books) {
    if (!book.deadline) {
      noDeadline.push(book);
    } else if (needsAttention(book.deadline, now)) {
      attention.push(book);
    } else {
      reading.push(book);
    }
  }

  return { attention, reading, noDeadline };
}
