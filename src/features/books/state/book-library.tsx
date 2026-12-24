import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { mockBooks } from "@/features/books/data/mock-books";
import type { Book } from "@/features/books/types/book";
import { getDashboardData } from "@/features/dashboard/data/get-dashboard-data";

export type ProgressUpdate = {
  id: string;
  bookId: string;
  previousPage: number;
  currentPage: number;
  percentage: number;
  createdAt: string;
};

type BookLibraryState = {
  booksById: Map<string, Book>;
  logsByBookId: Map<string, ProgressUpdate[]>;
  libraryIds: Set<string>;
};

type BookLibraryContextValue = BookLibraryState & {
  isInLibrary: (bookId: string) => boolean;
  toggleInLibrary: (bookId: string) => void;
  updateProgress: (bookId: string, currentPage: number) => void;
};

const BookLibraryContext = createContext<BookLibraryContextValue | null>(null);

export function BookLibraryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookLibraryState>(() => ({
    booksById: getDashboardData().booksById,
    logsByBookId: new Map(),
    libraryIds: new Set(mockBooks.map((book) => book.id)),
  }));

  const isInLibrary = useCallback(
    (bookId: string) => state.libraryIds.has(bookId),
    [state.libraryIds],
  );

  const toggleInLibrary = useCallback((bookId: string) => {
    setState((current) => {
      const libraryIds = new Set(current.libraryIds);
      if (libraryIds.has(bookId)) {
        libraryIds.delete(bookId);
      } else {
        libraryIds.add(bookId);
      }
      return { ...current, libraryIds };
    });
  }, []);

  const updateProgress = useCallback((bookId: string, requestedPage: number) => {
    setState((current) => {
      const book = current.booksById.get(bookId);
      if (!book) {
        return current;
      }

      const total = Math.max(book.totalPages, 0);
      const page = Math.min(Math.max(Math.round(requestedPage), 0), total);
      const previousPage = book.currentPage ?? 0;
      if (page === previousPage) {
        return current;
      }

      const entry: ProgressUpdate = {
        id: `${bookId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        bookId,
        previousPage,
        currentPage: page,
        percentage: total > 0 ? Math.round((page / total) * 100) : 0,
        createdAt: new Date().toISOString(),
      };

      const booksById = new Map(current.booksById);
      booksById.set(bookId, { ...book, currentPage: page });

      const logsByBookId = new Map(current.logsByBookId);
      logsByBookId.set(bookId, [
        entry,
        ...(current.logsByBookId.get(bookId) ?? []),
      ]);

      return { ...current, booksById, logsByBookId };
    });
  }, []);

  const value = useMemo<BookLibraryContextValue>(
    () => ({ ...state, isInLibrary, toggleInLibrary, updateProgress }),
    [state, isInLibrary, toggleInLibrary, updateProgress],
  );

  return (
    <BookLibraryContext.Provider value={value}>
      {children}
    </BookLibraryContext.Provider>
  );
}

export function useBookLibrary(): BookLibraryContextValue {
  const context = useContext(BookLibraryContext);
  if (!context) {
    throw new Error("useBookLibrary must be used within BookLibraryProvider");
  }
  return context;
}
