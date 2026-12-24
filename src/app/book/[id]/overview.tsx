import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BookCover } from "@/features/books/components/book-cover";
import { BookTabs } from "@/features/books/components/book-tabs";
import { DeadlineBadge } from "@/features/books/components/deadline-badge";
import { LibraryToggleButton } from "@/features/books/components/library-toggle-button";
import { PagesPerDay } from "@/features/books/components/pages-per-day";
import { ProgressLog } from "@/features/books/components/progress-log";
import { ProgressUpdateForm } from "@/features/books/components/progress-update-form";
import { ReadingProgress } from "@/features/books/components/reading-progress";
import { useBookLibrary } from "@/features/books/state/book-library";
import { useTheme } from "@/hooks/use-theme";

export default function BookOverviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const { booksById, logsByBookId, isInLibrary } = useBookLibrary();
  const book = id ? booksById.get(id) : undefined;
  const inLibrary = book ? isInLibrary(book.id) : false;

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: book?.title ?? "Book",
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerTitleStyle: { color: theme.text, fontWeight: "700" },
          headerShadowVisible: false,
          headerRight: () => (book ? <LibraryToggleButton bookId={book.id} /> : null),
        }}
      />
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor: theme.background }]}
        edges={["bottom"]}>
        {!book ? (
          <View style={styles.notFound}>
            <Text style={[styles.notFoundTitle, { color: theme.text }]}>
              Book not found
            </Text>
            <Text style={[styles.notFoundText, { color: theme.textSecondary }]}>
              We couldn&apos;t find a book with this ID.
            </Text>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}>
            <BookTabs />

            <View style={styles.summary}>
              <BookCover book={book} width={104} height={156} />
              <View style={styles.summaryDetails}>
                <Text style={[styles.title, { color: theme.text }]}>
                  {book.title}
                </Text>
                <Text style={[styles.author, { color: theme.textSecondary }]}>
                  {book.author}
                </Text>
                {inLibrary && <PagesPerDay book={book} variant="pill" />}
                {inLibrary && (
                  <ReadingProgress
                    currentPage={book.currentPage ?? 0}
                    totalPages={book.totalPages}
                  />
                )}
                <DeadlineBadge deadline={book.deadline} />
              </View>
            </View>

            {inLibrary && (
              <>
                <ProgressUpdateForm
                  key={book.id}
                  bookId={book.id}
                  currentPage={book.currentPage ?? 0}
                  totalPages={book.totalPages}
                />

                <ProgressLog updates={logsByBookId.get(book.id) ?? []} />
              </>
            )}
          </ScrollView>
        )}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 32,
    gap: 24,
  },
  summary: {
    flexDirection: "row",
    gap: 18,
    alignItems: "flex-start",
  },
  summaryDetails: {
    flex: 1,
    gap: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
  },
  author: {
    fontSize: 14,
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 8,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  notFoundText: {
    fontSize: 14,
    textAlign: "center",
  },
});
