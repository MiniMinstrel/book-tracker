import { Check, Plus } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { BookCover } from "@/features/books/components/book-cover";
import { PagesPerDay } from "@/features/books/components/pages-per-day";
import type { Book } from "@/features/books/types/book";
import { useTheme } from "@/hooks/use-theme";

type SearchResultCardProps = {
  book: Book;
  inLibrary: boolean;
  onOpen: (book: Book) => void;
  onAdd: (book: Book) => void;
};

export function SearchResultCard({
  book,
  inLibrary,
  onOpen,
  onAdd,
}: SearchResultCardProps) {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Open ${book.title} overview`}
        onPress={() => onOpen(book)}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}>
        <BookCover book={book} width={56} height={84} />
        <View style={styles.details}>
          <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
            {book.title}
          </Text>
          <Text
            style={[styles.author, { color: theme.textSecondary }]}
            numberOfLines={1}>
            {book.author}
          </Text>
          <Text style={[styles.pages, { color: theme.textMuted }]}>
            {book.totalPages} pages
          </Text>
          {inLibrary && book.deadline && (
            <PagesPerDay book={book} variant="pill" />
          )}
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          inLibrary ? `${book.title} is in your library` : `Add ${book.title} to library`
        }
        disabled={inLibrary}
        hitSlop={8}
        onPress={() => onAdd(book)}
        style={({ pressed }) => [
          styles.addButton,
          {
            backgroundColor: inLibrary
              ? theme.backgroundElement
              : theme.primary,
          },
          pressed && !inLibrary && styles.pressed,
        ]}>
        {inLibrary ? (
          <Check size={18} color={theme.textSecondary} strokeWidth={2.5} />
        ) : (
          <Plus size={18} color={theme.surfaceElevated} strokeWidth={2.5} />
        )}
      </Pressable>
    </View>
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
  main: {
    flex: 1,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  pressed: {
    opacity: 0.75,
  },
  details: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
  },
  author: {
    fontSize: 12,
  },
  pages: {
    fontSize: 11,
  },
  addButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
});
