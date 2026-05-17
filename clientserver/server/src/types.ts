export interface Book {
  isbn: string;
  name: string;
  author: string;
  pages: number;
  year: number;
  addedOn: string;
  deleted: boolean;
}

export type BookInput = Omit<Book, "addedOn" | "deleted">;

export interface BookStatus {
  total: number;
  available: number;
  popularity: number;
  readers: { id: string }[];
}

export interface Reader {
  readerNumber: number;
  name: string;
  birthday: string;
  deleted: boolean;
}

export type ReaderInput = Omit<Reader, "deleted">;

export interface ReaderStatus {
  rating: number;
  books: { isbn: string }[];
}

export interface ErrorBody {
  type: string;
  message: string;
  data?: Record<string, unknown>;
  stack?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  take: number;
}
