import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BookList } from "@/features/books/components/book-list";
import { useBookLibrary } from "@/features/books/state/book-library";
import { partitionBooksByDeadline } from "@/features/books/utils/deadline";

import { useTheme } from "@/hooks/use-theme";

export default function HomeScreen() {
  const theme = useTheme();
  const { booksById, isInLibrary } = useBookLibrary();

  const books = Array.from(booksById.values()).filter((book) =>
    isInLibrary(book.id),
  );
  const { attention, reading, noDeadline } = partitionBooksByDeadline(books);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  function openBook(id: string) {
    router.push({ pathname: "/book/[id]/overview", params: { id } });
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
      edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
              YOUR READING CORNER
            </Text>

            <Text style={[styles.greeting, { color: theme.text }]}>
              Good morning!
            </Text>

            <Text style={[styles.date, { color: theme.textSecondary }]}>
              {today}
            </Text>
          </View>

          <View
            style={[
              styles.profileCircle,
              { backgroundColor: theme.backgroundElement },
            ]}>
            <Text style={{ fontSize: 22 }}>📚</Text>
          </View>
        </View>

        <BookList
          title="Needs Attention"
          books={attention}
          tone="attention"
          onBookPress={(book) => openBook(book.id)}
        />
        <BookList
          title="Currently Reading"
          books={reading}
          onBookPress={(book) => openBook(book.id)}
        />
        <BookList
          title="No Deadline"
          subtitle="Read at your own pace"
          books={noDeadline}
          emptyState={{
            title: "Nothing without a deadline",
            description:
              "Books you add without a deadline will show up here.",
          }}
          onBookPress={(book) => openBook(book.id)}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 28,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
  },
  greeting: {
    fontSize: 29,
    fontWeight: "700",
    marginTop: 5,
  },
  date: {
    fontSize: 13,
    marginTop: 4,
  },
  profileCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
});
