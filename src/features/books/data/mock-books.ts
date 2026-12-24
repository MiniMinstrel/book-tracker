import type { Book } from "../types/book";

/** Builds an end-of-local-day deadline a given number of days from today. */
function deadlineInDays(days: number): string {
    const now = new Date();
    const due = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, 23, 59);
    return due.toISOString();
}

export const mockBooks: Book[] = [
    {
        id: "book-1",
        title: "The Midnight Library",
        author: "Matt Haig",
        coverColor: "#344B46",
        coverTextColor: "#F5E8D0",
        totalPages: 300,
        currentPage: 150,
        deadline: deadlineInDays(-1),
    },
    {
        id: "book-2",
        title: "Divine Rivals",
        author: "Rebecca Ross",
        coverColor: "#A66F50",
        coverTextColor: "#FFF1D9",
        totalPages: 400,
        currentPage: 200,
        deadline: deadlineInDays(2),
    },
    {
        id: "book-3",
        title: "The House in the Cerulean Sea",
        author: "TJ Klune",
        coverColor: "#7196A0",
        coverTextColor: "#FFFFFF",
        totalPages: 350,
        currentPage: 175,
        deadline: deadlineInDays(7),
    },
    {
        id: "book-4",
        title: "A Court of Thorns and Roses",
        author: "Sarah J. Maas",
        coverColor: "#594B40",
        coverTextColor: "#E8C9A7",
        totalPages: 400,
        currentPage: 200,
        deadline: deadlineInDays(10),
    },
    {
        id: "book-5",
        title: "Fourth Wing",
        author: "Rebecca Yarros",
        coverColor: "#633C38",
        coverTextColor: "#F1D7B5",
        totalPages: 450,
        currentPage: 225,
        deadline: deadlineInDays(14),
    },
    {
        id: "book-6",
        title: "A Novel Love Story",
        author: "Ashley Poston",
        coverColor: "#A66F50",
        coverTextColor: "#FFF1D9",
        totalPages: 300,
        currentPage: 150,
        deadline: deadlineInDays(21),
    },
    {
        id: "book-7",
        title: "The Last Letter",
        author: "Rebecca Yarros",
        coverColor: "#594B40",
        coverTextColor: "#E8C9A7",
        totalPages: 350,
        currentPage: 175,
        deadline: deadlineInDays(30),
    },
];
