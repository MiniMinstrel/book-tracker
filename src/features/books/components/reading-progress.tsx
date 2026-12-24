import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/use-theme";

type ReadingProgressProps = {
  currentPage: number;
  totalPages: number;
};

export function ReadingProgress({ currentPage, totalPages }: ReadingProgressProps) {
  const theme = useTheme();
  const safeTotal = Math.max(totalPages, 0);
  const page = Math.min(Math.max(currentPage, 0), safeTotal);
  const percent = safeTotal > 0 ? Math.round((page / safeTotal) * 100) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={[styles.pageText, { color: theme.textSecondary }]}>
          {page} / {safeTotal} pages
        </Text>
        <Text style={[styles.percentage, { color: theme.primary }]}>
          {percent}%
        </Text>
      </View>
      <View style={[styles.track, { backgroundColor: theme.backgroundElement }]}>
        <View
          style={[
            styles.fill,
            { width: `${percent}%`, backgroundColor: theme.primary },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  info: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  pageText: {
    fontSize: 11,
  },
  percentage: {
    fontSize: 11,
    fontWeight: "700",
  },
  track: {
    height: 8,
    borderRadius: 8,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 8,
  },
});
