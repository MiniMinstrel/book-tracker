import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BookList } from "@/features/books/components/book-list";
import { getDashboardData } from "@/features/dashboard/data/get-dashboard-data";

import { useTheme } from "@/hooks/use-theme";

export default function HomeScreen() {
  const theme = useTheme();

  // All dashboard data comes from the feature hook.
  const { booksById } = getDashboardData();
  const books = Array.from(booksById.values());

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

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

        <BookList title="Currently Reading" books={books} />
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
