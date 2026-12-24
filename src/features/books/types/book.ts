export interface Book {
    id: string;
    title: string;
    author: string;
    coverColor: string;
    coverTextColor: string;
    totalPages: number;
    currentPage?: number;
    deadline: string | null;
}