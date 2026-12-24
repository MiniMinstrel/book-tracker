import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/use-theme";

/** Top tab strip for book detail screens; additional tabs can be added here. */
export function BookTabs() {
  const theme = useTheme();

  return (
    <View style={[styles.tabBar, { borderBottomColor: theme.border }]}>
      <View style={styles.tab}>
        <Text style={[styles.tabLabel, { color: theme.primary }]}>Overview</Text>
        <View style={[styles.indicator, { backgroundColor: theme.primary }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    borderBottomWidth: 1,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 4,
    marginRight: 24,
    alignItems: "center",
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: "700",
  },
  indicator: {
    height: 2,
    width: "100%",
    borderRadius: 1,
    marginTop: 10,
  },
});
