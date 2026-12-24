import { Check, Plus } from "lucide-react-native";
import { Pressable, StyleSheet } from "react-native";

import { useBookLibrary } from "@/features/books/state/book-library";
import { useTheme } from "@/hooks/use-theme";

type LibraryToggleButtonProps = {
  bookId: string;
};

export function LibraryToggleButton({ bookId }: LibraryToggleButtonProps) {
  const theme = useTheme();
  const { isInLibrary, removeBookFromLibrary, requestAddBook } = useBookLibrary();
  const inLibrary = isInLibrary(bookId);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        inLibrary ? "Remove book from library" : "Add book to library"
      }
      onPress={() =>
        inLibrary ? removeBookFromLibrary(bookId) : requestAddBook(bookId)
      }
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: inLibrary
            ? theme.primary
            : theme.backgroundElement,
        },
        pressed && styles.pressed,
      ]}>
      {inLibrary ? (
        <Check size={20} color={theme.surfaceElevated} strokeWidth={2.5} />
      ) : (
        <Plus size={20} color={theme.text} strokeWidth={2.5} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.8,
  },
});
