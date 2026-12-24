import { Calendar, X } from "lucide-react-native";
import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { getDaysUntilDeadline } from "@/features/books/utils/deadline";
import { useTheme } from "@/hooks/use-theme";

type AddBookDialogProps = {
  bookTitle: string;
  onAdd: (deadline: string | null) => void;
  onClose: () => void;
};

function localDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateInDays(days: number): string {
  const now = new Date();
  return localDateString(
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + days),
  );
}

/** Converts a YYYY-MM-DD input to an end-of-local-day ISO deadline. */
function parseDateInput(input: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.trim());
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day, 23, 59);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date.toISOString();
}

const QUICK_DATES = [
  { label: "In 1 week", days: 7 },
  { label: "In 2 weeks", days: 14 },
  { label: "In 1 month", days: 30 },
];

export function AddBookDialog({
  bookTitle,
  onAdd,
  onClose,
}: AddBookDialogProps) {
  const theme = useTheme();
  const [dateInput, setDateInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const deadline = parseDateInput(dateInput);
  const isValid =
    deadline !== null && getDaysUntilDeadline(deadline) >= 0;

  function handleAddWithDeadline() {
    if (!isValid || !deadline) {
      setError("Choose a valid date (YYYY-MM-DD) from today onward.");
      return;
    }
    onAdd(deadline);
  }

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close dialog"
          onPress={onClose}
          style={styles.backdrop}
        />
        <ScrollView
          bounces={false}
          contentContainerStyle={styles.centered}
          keyboardShouldPersistTaps="handled">
          <View style={[styles.dialog, { backgroundColor: theme.surface }]}>
            <View style={styles.header}>
              <Text style={[styles.title, { color: theme.text }]}>
                Add to your library
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close dialog"
                onPress={onClose}
                hitSlop={8}>
                <X size={20} color={theme.textSecondary} />
              </Pressable>
            </View>

            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              When do you want to finish &ldquo;{bookTitle}&rdquo;? Or skip if
              you&apos;re not getting around to it yet.
            </Text>

            <View
              style={[
                styles.inputRow,
                {
                  backgroundColor: theme.background,
                  borderColor: theme.border,
                },
              ]}>
              <Calendar size={18} color={theme.primary} />
              <TextInput
                accessibilityLabel="Deadline date"
                value={dateInput}
                onChangeText={(text) => {
                  setDateInput(text);
                  setError(null);
                }}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={theme.textMuted}
                autoCapitalize="none"
                style={[styles.input, { color: theme.text }]}
              />
            </View>

            {error && (
              <Text style={[styles.error, { color: theme.error }]}>{error}</Text>
            )}

            <View style={styles.chips}>
              {QUICK_DATES.map((option) => (
                <Pressable
                  key={option.days}
                  accessibilityRole="button"
                  onPress={() => {
                    setDateInput(dateInDays(option.days));
                    setError(null);
                  }}
                  style={[
                    styles.chip,
                    { backgroundColor: theme.backgroundElement },
                  ]}>
                  <Text style={[styles.chipText, { color: theme.text }]}>
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Pressable
              accessibilityRole="button"
              disabled={!isValid}
              onPress={handleAddWithDeadline}
              style={({ pressed }) => [
                styles.button,
                {
                  backgroundColor: isValid
                    ? theme.primary
                    : theme.backgroundElement,
                },
                pressed && isValid && styles.pressed,
              ]}>
              <Text
                style={[
                  styles.buttonText,
                  { color: isValid ? theme.surfaceElevated : theme.textMuted },
                ]}>
                Add with deadline
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => onAdd(null)}
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: theme.backgroundElement },
                pressed && styles.pressed,
              ]}>
              <Text style={[styles.buttonText, { color: theme.text }]}>
                Skip — no deadline
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={onClose}
              style={styles.cancelButton}>
              <Text style={[styles.cancelText, { color: theme.textSecondary }]}>
                Cancel
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  centered: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  dialog: {
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
  },
  error: {
    fontSize: 12,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  button: {
    height: 46,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.85,
  },
  cancelButton: {
    alignItems: "center",
    paddingVertical: 4,
  },
  cancelText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
