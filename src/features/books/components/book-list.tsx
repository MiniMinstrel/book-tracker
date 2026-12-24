import { StyleSheet, Text, View } from "react-native";

import { BookCard } from "@/features/books/components/book-card";
import type { Book } from "@/features/books/types/book";
import { useTheme } from "@/hooks/use-theme";

type BookListProps = {
  title: string;
  books: Book[];
  onBookPress?: (book: Book) => void;
};

export function BookList({ title, books, onBookPress }: BookListProps) {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            {title}
          </Text>
          <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
            {books.length === 0
              ? "No books yet"
              : "Pick up where you left off"}
          </Text>
        </View>
        <View
          style={[
            styles.countBadge,
            { backgroundColor: theme.backgroundElement },
          ]}>
          <Text style={[styles.countBadgeText, { color: theme.text }]}>
            {books.length}
          </Text>
        </View>
      </View>

      {books.length === 0 ? (
        <View style={[styles.emptyCard, { backgroundColor: theme.surface }]}>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            Your shelf is empty
          </Text>
          <Text
            style={[styles.emptyDescription, { color: theme.textSecondary }]}>
            Add a book to start tracking your reading progress.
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
