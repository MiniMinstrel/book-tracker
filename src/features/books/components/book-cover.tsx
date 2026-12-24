import { StyleSheet, Text, View } from "react-native";

import type { Book } from "@/features/books/types/book";

type BookCoverProps = {
  book: Pick<Book, "title" | "author" | "coverColor" | "coverTextColor">;
  width?: number;
  height?: number;
};

export function BookCover({ book, width = 76, height = 112 }: BookCoverProps) {
  return (
    <View
      style={[
        styles.cover,
        {
          width,
          height,
          backgroundColor: book.coverColor,
        },
      ]}>
      <View style={styles.coverContent}>
        <Text
          style={[styles.coverTitle, { color: book.coverTextColor }]}
          numberOfLines={3}>
          {book.title}
        </Text>
        <View
          style={[styles.coverDivider, { backgroundColor: book.coverTextColor }]}
        />
        <Text
          style={[styles.coverAuthor, { color: book.coverTextColor }]}
          numberOfLines={2}>
          {book.author}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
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
});
