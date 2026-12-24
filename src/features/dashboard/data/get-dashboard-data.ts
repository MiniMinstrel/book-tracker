import { mockBooks } from "@/features/books/data/mock-books";

export function getDashboardData() {
    const booksById = new Map(mockBooks.map((book) => [book.id, book]));

    return {
        booksById
    };
}