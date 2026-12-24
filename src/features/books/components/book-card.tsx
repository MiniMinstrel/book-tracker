import { Pressable, StyleSheet, Text, View } from "react-native";

import { BookCover } from "@/features/books/components/book-cover";
import { DeadlineBadge } from "@/features/books/components/deadline-badge";
import { PagesPerDay } from "@/features/books/components/pages-per-day";
import { ReadingProgress } from "@/features/books/components/reading-progress";
import type { Book } from "@/features/books/types/book";
import { useTheme } from "@/hooks/use-theme";

type BookCardProps = {
  book: Book;
  onPress?: (book: Book) => void;
};

export function BookCard({ book, onPress }: BookCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress ? () => onPress(book) : undefined}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.surface },
        pressed && onPress && styles.pressed,
      ]}>
      <BookCover book={book} width={66} height={98} />
      <View style={styles.details}>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
          {book.title}
        </Text>
        <Text
          style={[styles.author, { color: theme.textSecondary }]}
          numberOfLines={1}>
          {book.author}
        </Text>
        <ReadingProgress
          currentPage={book.currentPage ?? 0}
          totalPages={book.totalPages}
        />
        <DeadlineBadge deadline={book.deadline} />
      </View>
      <PagesPerDay book={book} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 16,
    gap: 10,
  },
  pressed: {
    opacity: 0.85,
  },
  details: {
    flexGrow: 1,
    justifyContent: "center",
    gap: 6,
    width: "25%",
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
  },
  author: {
    fontSize: 12,
  },
});
