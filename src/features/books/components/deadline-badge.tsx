import { StyleSheet, Text, View } from "react-native";

import {
  formatDaysRemaining,
  formatDueDate,
  getDeadlineStatus,
} from "@/features/books/utils/deadline";
import { getStatusColors } from "@/features/books/utils/status-colors";
import { useTheme } from "@/hooks/use-theme";

type DeadlineBadgeProps = {
  deadline: string | null;
};

export function DeadlineBadge({ deadline }: DeadlineBadgeProps) {
  const theme = useTheme();
  const status = getDeadlineStatus(deadline);
  const colors = getStatusColors(status, theme);

  return (
    <View style={[styles.box, { backgroundColor: colors.background }]}>
      <Text
        style={[
          styles.date,
          { color: deadline ? theme.text : theme.textSecondary },
        ]}>
        {formatDueDate(deadline)}
      </Text>
      {deadline && (
        <Text style={[styles.status, { color: colors.accent }]}>
          {formatDaysRemaining(deadline)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: "row",
    alignSelf: "flex-start",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 6,
    width: "100%",
  },
  date: {
    fontSize: 10,
    fontWeight: "600",
  },
  status: {
    fontSize: 10,
    fontWeight: "700",
  },
});
