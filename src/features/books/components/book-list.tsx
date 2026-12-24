import { StyleSheet, Text, View } from "react-native";

import { BookCard } from "@/features/books/components/book-card";
import type { Book } from "@/features/books/types/book";
import { useTheme } from "@/hooks/use-theme";

type BookListProps = {
  title: string;
  subtitle?: string;
  emptyState?: { title: string; description: string };
  books: Book[];
  tone?: "default" | "attention";
  onBookPress?: (book: Book) => void;
};

export function BookList({
  title,
  subtitle,
  emptyState,
  books,
  tone = "default",
  onBookPress,
}: BookListProps) {
  const theme = useTheme();
  const isAttention = tone === "attention";

  const description =
    books.length === 0
      ? isAttention
        ? "Nothing due soon"
        : "No books yet"
      : subtitle ??
        (isAttention
          ? "Due soon — make time to finish"
          : "Pick up where you left off");

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text
            style={[
              styles.sectionTitle,
              { color: isAttention ? theme.error : theme.text },
            ]}>
            {title}
          </Text>
          <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
            {description}
          </Text>
        </View>
        <View
          style={[
            styles.countBadge,
            {
              backgroundColor: isAttention
                ? theme.error
                : theme.backgroundElement,
            },
          ]}>
          <Text
            style={[
              styles.countBadgeText,
              { color: isAttention ? theme.surfaceElevated : theme.text },
            ]}>
            {books.length}
          </Text>
        </View>
      </View>

      {books.length === 0 ? (
        <View style={[styles.emptyCard, { backgroundColor: theme.surface }]}>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            {emptyState?.title ??
              (isAttention ? "All caught up" : "Your shelf is empty")}
          </Text>
          <Text
            style={[styles.emptyDescription, { color: theme.textSecondary }]}>
            {emptyState?.description ??
              (isAttention
                ? "No deadlines are approaching."
                : "Add a book to start tracking your reading progress.")}
          </Text>
        </View>
      ) : (
        books.map((book) => (
          <BookCard key={book.id} book={book} onPress={onBookPress} />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  sectionSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  countBadge: {
    minWidth: 28,
    height: 28,
    paddingHorizontal: 8,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  countBadgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  emptyCard: {
    padding: 18,
    borderRadius: 15,
    gap: 5,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  emptyDescription: {
    fontSize: 12,
  },
});
