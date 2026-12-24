import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { useBookLibrary } from "@/features/books/state/book-library";
import { useTheme } from "@/hooks/use-theme";

type ProgressUpdateFormProps = {
  bookId: string;
  currentPage: number;
  totalPages: number;
};

export function ProgressUpdateForm({
  bookId,
  currentPage,
  totalPages,
}: ProgressUpdateFormProps) {
  const theme = useTheme();
  const { updateProgress } = useBookLibrary();
  const [value, setValue] = useState(String(currentPage));
  const [error, setError] = useState<string | null>(null);

  const trimmed = value.trim();
  const parsed = Number(trimmed);
  const isValid =
    trimmed !== "" &&
    Number.isFinite(parsed) &&
    parsed >= 0 &&
    parsed <= totalPages;

  function handleSubmit() {
    if (!isValid) {
      setError(`Enter a page between 0 and ${totalPages}.`);
      return;
    }
    setError(null);
    updateProgress(bookId, parsed);
  }

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <Text style={[styles.heading, { color: theme.text }]}>
        Update progress
      </Text>
      <Text style={[styles.helper, { color: theme.textSecondary }]}>
        Current page (out of {totalPages})
      </Text>
      <View style={styles.row}>
        <TextInput
          accessibilityLabel="Current page"
          keyboardType="number-pad"
          value={value}
          onChangeText={(text) => {
            setValue(text);
            setError(null);
          }}
          placeholder="0"
          placeholderTextColor={theme.textMuted}
          style={[
            styles.input,
            {
              color: theme.text,
              backgroundColor: theme.background,
              borderColor: theme.border,
            },
          ]}
        />
        <Pressable
          accessibilityRole="button"
          onPress={handleSubmit}
          disabled={!isValid}
          style={({ pressed }) => [
            styles.submit,
            {
              backgroundColor: isValid
                ? theme.primary
                : theme.backgroundElement,
            },
            pressed && isValid && styles.pressed,
          ]}>
          <Text
            style={[
              styles.submitText,
              { color: isValid ? theme.surfaceElevated : theme.textMuted },
            ]}>
            Save
          </Text>
        </Pressable>
      </View>
      {error && <Text style={[styles.error, { color: theme.error }]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    gap: 10,
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
  },
  helper: {
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 15,
    fontWeight: "600",
  },
  submit: {
    height: 44,
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  submitText: {
    fontSize: 14,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.85,
  },
  error: {
    fontSize: 12,
  },
});
