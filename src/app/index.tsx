import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { getDashboardData } from "@/features/dashboard/data/get-dashboard-data";

import { Colors } from "@/constants/theme";

export default function HomeScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === "dark" ? "dark" : "light"];

  // All dashboard data comes from the feature hook.
  const { booksById } = getDashboardData();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.textSecondary }]}>
              YOUR READING CORNER
            </Text>

            <Text style={[styles.greeting, { color: colors.text }]}>
              Good morning!
            </Text>

            <Text style={[styles.date, { color: colors.textSecondary }]}>
              {today}
            </Text>
          </View>

          <View
            style={[
              styles.profileCircle,
              { backgroundColor: colors.backgroundElement },
            ]}>
            <Text style={{ fontSize: 22 }}>📚</Text>
          </View>
        </View>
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
  sectionLink: {
    fontSize: 12,
    fontWeight: "600",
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
  readingCard: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 16,
    gap: 14,
  },
  bookCover: {
    borderRadius: 5,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  coverContent: {
    flex: 1,
    padding: 9,
    justifyContent: "center",
  },
  coverTitle: {
    fontSize: 11,
    fontWeight: "800",
    lineHeight: 15,
    textAlign: "center",
  },
  coverDivider: {
    height: 1,
    opacity: 0.7,
    marginVertical: 7,
  },
  coverAuthor: {
    fontSize: 8,
    textAlign: "center",
  },
  readingDetails: {
    flex: 1,
    justifyContent: "center",
    gap: 7,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  bookAuthor: {
    fontSize: 12,
  },
  readingProgressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  pageText: {
    fontSize: 11,
  },
  percentage: {
    fontSize: 11,
    fontWeight: "700",
  },
  progressTrack: {
    height: 8,
    borderRadius: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 8,
  },
  arcCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    borderRadius: 15,
    gap: 12,
  },
  arcIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  arcDetails: {
    flex: 1,
    gap: 4,
  },
  arcDeadline: {
    fontSize: 11,
    marginTop: 2,
  },
  arcStatus: {
    fontSize: 11,
    fontWeight: "600",
  },
  deadlineBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  finishedBook: {
    width: 110,
    marginRight: 16,
    gap: 6,
  },
  finishedTitle: {
    fontSize: 12,
    fontWeight: "700",
    marginTop: 3,
  },
  footer: {
    alignItems: "center",
    paddingTop: 4,
  },
});
