import { StyleSheet, Text, View } from "react-native";

import {
  formatDaysRemaining,
  formatDueDate,
  getDeadlineStatus,
} from "@/features/books/utils/deadline";
import { useTheme } from "@/hooks/use-theme";

type DeadlineBadgeProps = {
  deadline: string | null;
};

export function DeadlineBadge({ deadline }: DeadlineBadgeProps) {
  const theme = useTheme();
  const status = getDeadlineStatus(deadline);
  const statusColor =
    status === "overdue"
      ? theme.error
      : status === "attention"
        ? theme.warning
        : theme.textSecondary;

  return (
    <View
      style={[styles.badge, { backgroundColor: theme.backgroundElement }]}>
      <Text style={[styles.date, { color: deadline ? theme.text : theme.textSecondary }]}>
        {formatDueDate(deadline)}
      </Text>
      {deadline && (
        <Text style={[styles.status, { color: statusColor }]}>
          {formatDaysRemaining(deadline)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  date: {
    fontSize: 11,
    fontWeight: "600",
  },
  status: {
    fontSize: 11,
    fontWeight: "700",
  },
});
