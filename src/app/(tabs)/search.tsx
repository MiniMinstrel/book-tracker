import { router } from "expo-router";
import { Search as SearchIcon, X } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SearchResultCard } from "@/features/books/components/search-result-card";
import { useBookLibrary } from "@/features/books/state/book-library";
import { useTheme } from "@/hooks/use-theme";

export default function SearchScreen() {
  const theme = useTheme();
  const { booksById, isInLibrary, requestAddBook } = useBookLibrary();
  const [query, setQuery] = useState("");

  const allBooks = useMemo(() => Array.from(booksById.values()), [booksById]);
  const normalized = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      normalized === ""
        ? allBooks
        : allBooks.filter(
            (book) =>
              book.title.toLowerCase().includes(normalized) ||
              book.author.toLowerCase().includes(normalized),
          ),
    [allBooks, normalized],
  );

  function openBook(id: string) {
    router.push({ pathname: "/book/[id]/overview", params: { id } });
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
      edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
            FIND YOUR NEXT READ
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>Search</Text>
        </View>

        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}>
          <SearchIcon size={18} color={theme.textSecondary} />
          <TextInput
            accessibilityLabel="Search books"
            value={query}
            onChangeText={setQuery}
            placeholder="Search by title or author"
            placeholderTextColor={theme.textMuted}
            autoCapitalize="none"
            style={[styles.input, { color: theme.text }]}
          />
          {query !== "" && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setQuery("")}
              hitSlop={8}>
              <X size={18} color={theme.textSecondary} />
            </Pressable>
          )}
        </View>

        <View style={styles.resultsHeader}>
          <Text style={[styles.resultsLabel, { color: theme.textSecondary }]}>
            {normalized === ""
              ? "Available books"
              : `${results.length} ${results.length === 1 ? "result" : "results"}`}
          </Text>
        </View>

        {results.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: theme.surface }]}>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>
              No books found
            </Text>
            <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
              Try another title or author.
            </Text>
          </View>
        ) : (
          <View style={styles.results}>
            {results.map((book) => (
              <SearchResultCard
                key={book.id}
                book={book}
                inLibrary={isInLibrary(book.id)}
                onOpen={(selected) => openBook(selected.id)}
                onAdd={(selected) => requestAddBook(selected.id)}
              />
            ))}
          </View>
        )}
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
    gap: 20,
  },
  header: {
    gap: 4,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
  },
  title: {
    fontSize: 29,
    fontWeight: "700",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 48,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
  resultsHeader: {
    marginTop: 2,
  },
  resultsLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  results: {
    gap: 12,
  },
  empty: {
    padding: 20,
    borderRadius: 15,
    gap: 6,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  emptyDescription: {
    fontSize: 13,
  },
});
