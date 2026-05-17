import { AppError } from "../errors/AppError.js";
import type { Book, BookInput, BookStatus } from "../types.js";
import {
  compareValues,
  matchesFilter,
  paginate,
  type ListQueryOptions,
} from "../utils/listQuery.js";

const BOOK_STRING_FIELDS = ["isbn", "name", "author"] as const;

export class BookStore {
  private readonly books = new Map<string, Book>();
  private readonly popularity = new Map<string, number>();
  private readonly activeLoan = new Map<string, number>();

  list(options: ListQueryOptions) {
    const filtered = [...this.books.values()]
      .filter((book) => !book.deleted)
      .filter((book) =>
        matchesFilter(
          [book.isbn, book.name, book.author],
          options.filter,
        ),
      );

    const sorted = filtered.sort((a, b) => {
      const field = options.sortField as keyof Book;
      const left = this.getSortableValue(a, field);
      const right = this.getSortableValue(b, field);
      const cmp = compareValues(left, right);
      return options.sortDesc ? -cmp : cmp;
    });

    return paginate(sorted, options);
  }

  getByIsbn(isbn: string): Book {
    const book = this.books.get(isbn);
    if (!book || book.deleted) {
      throw new AppError(404, "not_found", `Book ${isbn} not found`);
    }
    return book;
  }

  create(input: BookInput): Book {
    if (this.books.has(input.isbn)) {
      const existing = this.books.get(input.isbn)!;
      if (!existing.deleted) {
        throw new AppError(409, "conflict", `Book ${input.isbn} already exists`);
      }
    }

    const book: Book = {
      ...input,
      addedOn: new Date().toISOString(),
      deleted: false,
    };
    this.books.set(book.isbn, book);
    if (!this.popularity.has(book.isbn)) {
      this.popularity.set(book.isbn, 0);
    }
    return book;
  }

  update(isbn: string, patch: Partial<BookInput>): Book {
    const book = this.getByIsbn(isbn);
    const updated: Book = {
      ...book,
      ...patch,
      isbn: book.isbn,
      addedOn: book.addedOn,
      deleted: false,
    };
    this.books.set(isbn, updated);
    return updated;
  }

  softDelete(isbn: string): Book {
    const book = this.getByIsbn(isbn);
    if (this.activeLoan.has(isbn)) {
      throw new AppError(
        409,
        "conflict",
        `Book ${isbn} is currently on loan`,
      );
    }
    book.deleted = true;
    this.books.set(isbn, book);
    return book;
  }

  getStatus(isbn: string): BookStatus {
    this.getByIsbn(isbn);
    const holder = this.activeLoan.get(isbn);
    return {
      total: 1,
      available: holder === undefined ? 1 : 0,
      popularity: this.popularity.get(isbn) ?? 0,
      readers: holder !== undefined ? [{ id: String(holder) }] : [],
    };
  }

  isAvailable(isbn: string): boolean {
    const book = this.books.get(isbn);
    if (!book || book.deleted) {
      return false;
    }
    return !this.activeLoan.has(isbn);
  }

  loan(isbn: string, readerNumber: number): void {
    this.getByIsbn(isbn);
    if (!this.isAvailable(isbn)) {
      throw new AppError(409, "conflict", `Book ${isbn} is not available`);
    }
    this.activeLoan.set(isbn, readerNumber);
    this.popularity.set(isbn, (this.popularity.get(isbn) ?? 0) + 1);
  }

  returnBook(isbn: string, readerNumber: number): void {
    this.getByIsbn(isbn);
    const holder = this.activeLoan.get(isbn);
    if (holder === undefined || holder !== readerNumber) {
      throw new AppError(
        404,
        "not_found",
        `Reader ${readerNumber} has not taken book ${isbn}`,
      );
    }
    this.activeLoan.delete(isbn);
  }

  getBooksForReader(readerNumber: number): string[] {
    return [...this.activeLoan.entries()]
      .filter(([, holder]) => holder === readerNumber)
      .map(([isbn]) => isbn);
  }

  reset(): void {
    this.books.clear();
    this.popularity.clear();
    this.activeLoan.clear();
  }

  private getSortableValue(book: Book, field: keyof Book): string | number {
    if (field === "pages" || field === "year") {
      return book[field];
    }
    if (field === "addedOn") {
      return book.addedOn;
    }
    if (BOOK_STRING_FIELDS.includes(field as (typeof BOOK_STRING_FIELDS)[number])) {
      return book[field] as string;
    }
    return book.name;
  }
}

export const bookStore = new BookStore();
