export interface Book {
  isbn: string;
  name: string;
  author: string;
  pages: number;
  year: number;
  addedOn: string;
  deleted: boolean;
}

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

export interface ReaderStatus {
  rating: number;
  books: { isbn: string }[];
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  take: number;
}

export interface ApiError {
  type: string;
  message: string;
  data?: Record<string, unknown>;
}
