import { StyleSheet, Text, View } from "react-native";

import type { Book } from "@/features/books/types/book";
import {
  getDeadlineStatus,
  getPagesPerDay,
} from "@/features/books/utils/deadline";
import { getStatusColors } from "@/features/books/utils/status-colors";
import { useTheme } from "@/hooks/use-theme";

type PagesPerDayProps = {
  book: Book;
  variant?: "box" | "pill";
};

export function PagesPerDay({ book, variant = "box" }: PagesPerDayProps) {
  const theme = useTheme();
  const pagesPerDay = getPagesPerDay(book);
  if (!book.deadline || pagesPerDay === null) {
    return null;
  }

  const status = getDeadlineStatus(book.deadline);
  const colors = getStatusColors(status, theme);

  if (variant === "pill") {
    return (
      <View style={[styles.pill, { backgroundColor: colors.background }]}>
        <Text style={[styles.pillValue, { color: colors.accent }]}>
          {pagesPerDay}
        </Text>
        <View style={styles.pillLabelContainer}>
          <Text style={[styles.pillLabel, { color: theme.text }]}>
            pages / day
          </Text>
          <Text style={[styles.pillHint, { color: theme.textSecondary }]}>
            {status === "overdue" ? "to catch up" : "to finish on time"}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.box,
        {
          backgroundColor: colors.background,
          borderColor: colors.accent,
        },
      ]}>
      <Text style={[styles.boxValue, { color: colors.accent }]}>
        {pagesPerDay}
      </Text>
      <Text style={[styles.boxLabel, { color: theme.text }]}>pages / day</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 70,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 2,
    borderRadius: 12,
    borderWidth: 1,
  },
  boxValue: {
    fontSize: 20,
    fontWeight: "800",
  },
  boxLabel: {
    fontSize: 8,
    fontWeight: "700",
    lineHeight: 13,
  },
  boxHint: {
    fontSize: 8,
  },
  pill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
  },
  pillValue: {
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 26,
  },
  pillLabelContainer: {
    gap: 1,
  },
  pillLabel: {
    fontSize: 11,
    fontWeight: "700",
  },
  pillHint: {
    fontSize: 9,
  },
});
