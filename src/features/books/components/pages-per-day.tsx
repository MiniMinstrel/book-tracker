import { StyleSheet, Text, View } from "react-native";

import type { Book } from "@/features/books/types/book";
import { getDeadlineStatus, getPagesPerDay } from "@/features/books/utils/deadline";
import { useTheme } from "@/hooks/use-theme";

type PagesPerDayProps = {
  book: Book;
};

export function PagesPerDay({ book }: PagesPerDayProps) {
  const theme = useTheme();
  const pagesPerDay = getPagesPerDay(book);
  if (!book.deadline || pagesPerDay === null) {
    return null;
  }

  const status = getDeadlineStatus(book.deadline);
  const accentColor =
    status === "overdue"
      ? theme.error
      : status === "attention"
        ? theme.warning
        : theme.primary;

  return (
    <View style={[styles.pill, { backgroundColor: theme.primaryLight }]}>
      <Text style={[styles.value, { color: accentColor }]}>{pagesPerDay}</Text>
      <View style={styles.labelContainer}>
        <Text style={[styles.label, { color: theme.text }]}>pages / day</Text>
        <Text style={[styles.hint, { color: theme.textSecondary }]}>
          {status === "overdue" ? "to catch up" : "to finish on time"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  value: {
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 26,
  },
  labelContainer: {
    gap: 1,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
  },
  hint: {
    fontSize: 9,
  },
});
