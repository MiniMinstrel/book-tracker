import { StyleSheet, Text, View } from "react-native";

import type { ProgressUpdate } from "@/features/books/state/book-library";
import { useTheme } from "@/hooks/use-theme";

type ProgressLogProps = {
  updates: ProgressUpdate[];
};

function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function ProgressLog({ updates }: ProgressLogProps) {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <Text style={[styles.heading, { color: theme.text }]}>Progress log</Text>
      {updates.length === 0 ? (
        <View style={[styles.empty, { backgroundColor: theme.surface }]}>
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
            No progress updates yet. Save your current page above to start your
            log.
          </Text>
        </View>
      ) : (
        updates.map((entry) => (
          <View
            key={entry.id}
            style={[styles.entry, { backgroundColor: theme.surface }]}>
            <View style={styles.entryDetails}>
              <Text style={[styles.pages, { color: theme.text }]}>
                {entry.previousPage} → {entry.currentPage} pages
              </Text>
              <Text style={[styles.timestamp, { color: theme.textSecondary }]}>
                {formatTimestamp(entry.createdAt)}
              </Text>
            </View>
            <Text style={[styles.percentage, { color: theme.primary }]}>
              {entry.percentage}%
            </Text>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 12,
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
  },
  empty: {
    padding: 16,
    borderRadius: 14,
  },
  emptyText: {
    fontSize: 13,
    lineHeight: 19,
  },
  entry: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 14,
    gap: 12,
  },
  entryDetails: {
    flex: 1,
    gap: 4,
  },
  pages: {
    fontSize: 14,
    fontWeight: "600",
  },
  timestamp: {
    fontSize: 11,
  },
  percentage: {
    fontSize: 14,
    fontWeight: "700",
  },
});
