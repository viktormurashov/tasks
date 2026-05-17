import { AppError } from "../errors/AppError.js";
import type { Reader, ReaderInput, ReaderStatus } from "../types.js";
import { bookStore } from "./BookStore.js";
import {
  compareValues,
  matchesFilter,
  paginate,
  type ListQueryOptions,
} from "../utils/listQuery.js";

export class ReaderStore {
  private readonly readers = new Map<number, Reader>();
  private readonly totalLoans = new Map<number, number>();
  private nextReaderNumber = 1;

  list(options: ListQueryOptions) {
    const filtered = [...this.readers.values()]
      .filter((reader) => !reader.deleted)
      .filter((reader) =>
        matchesFilter([String(reader.readerNumber), reader.name], options.filter),
      );

    const sorted = filtered.sort((a, b) => {
      const field = options.sortField;
      const left = this.getSortableValue(a, field);
      const right = this.getSortableValue(b, field);
      const cmp = compareValues(left, right);
      return options.sortDesc ? -cmp : cmp;
    });

    return paginate(sorted, options);
  }

  getById(readerNumber: number): Reader {
    const reader = this.readers.get(readerNumber);
    if (!reader || reader.deleted) {
      throw new AppError(404, "not_found", `Reader ${readerNumber} not found`);
    }
    return reader;
  }

  create(input: ReaderInput): Reader {
    if (this.readers.has(input.readerNumber)) {
      const existing = this.readers.get(input.readerNumber)!;
      if (!existing.deleted) {
        throw new AppError(
          409,
          "conflict",
          `Reader ${input.readerNumber} already exists`,
        );
      }
    }

    const reader: Reader = { ...input, deleted: false };
    this.readers.set(reader.readerNumber, reader);
    if (!this.totalLoans.has(reader.readerNumber)) {
      this.totalLoans.set(reader.readerNumber, 0);
    }
    this.nextReaderNumber = Math.max(
      this.nextReaderNumber,
      reader.readerNumber + 1,
    );
    return reader;
  }

  createAuto(input: Omit<ReaderInput, "readerNumber">): Reader {
    return this.create({
      ...input,
      readerNumber: this.nextReaderNumber++,
    });
  }

  update(readerNumber: number, patch: Partial<ReaderInput>): Reader {
    const reader = this.getById(readerNumber);
    const updated: Reader = {
      ...reader,
      ...patch,
      readerNumber: reader.readerNumber,
      deleted: false,
    };
    this.readers.set(readerNumber, updated);
    return updated;
  }

  softDelete(readerNumber: number): Reader {
    const reader = this.getById(readerNumber);
    const active = bookStore.getBooksForReader(readerNumber);
    if (active.length > 0) {
      throw new AppError(
        409,
        "conflict",
        `Reader ${readerNumber} still has borrowed books`,
      );
    }
    reader.deleted = true;
    this.readers.set(readerNumber, reader);
    return reader;
  }

  getStatus(readerNumber: number): ReaderStatus {
    this.getById(readerNumber);
    const books = bookStore.getBooksForReader(readerNumber);
    return {
      rating: this.totalLoans.get(readerNumber) ?? 0,
      books: books.map((isbn) => ({ isbn })),
    };
  }

  recordLoan(readerNumber: number): void {
    this.getById(readerNumber);
    this.totalLoans.set(
      readerNumber,
      (this.totalLoans.get(readerNumber) ?? 0) + 1,
    );
  }

  reset(): void {
    this.readers.clear();
    this.totalLoans.clear();
    this.nextReaderNumber = 1;
  }

  private getSortableValue(reader: Reader, field: string): string | number {
    if (field === "readerNumber") {
      return reader.readerNumber;
    }
    if (field === "birthday") {
      return reader.birthday;
    }
    return reader.name;
  }
}

export const readerStore = new ReaderStore();
