import { Colors } from "@/constants/theme";
import type { DeadlineStatus } from "@/features/books/utils/deadline";

type ThemePalette = { [K in keyof typeof Colors.light]: string };

export type StatusColors = {
  background: string;
  accent: string;
};

/** Shared status-driven tinting for deadline and pages-per-day boxes. */
export function getStatusColors(
  status: DeadlineStatus,
  theme: ThemePalette,
): StatusColors {
  switch (status) {
    case "overdue":
      return { background: theme.errorLight, accent: theme.error };
    case "attention":
      return { background: theme.warningLight, accent: theme.warning };
    case "upcoming":
      return { background: theme.successLight, accent: theme.primary };
    case "none":
      return { background: theme.backgroundElement, accent: theme.textSecondary };
  }
}
