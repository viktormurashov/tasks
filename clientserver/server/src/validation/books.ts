import { AppError } from "../errors/AppError.js";
import type { BookInput } from "../types.js";

export function parseBookInput(body: unknown, partial = false): Partial<BookInput> {
  if (typeof body !== "object" || body === null) {
    throw new AppError(400, "validation_error", "Invalid request body");
  }

  const data = body as Record<string, unknown>;
  const result: Partial<BookInput> = {};

  if (!partial || data.isbn !== undefined) {
    if (typeof data.isbn !== "string" || !data.isbn.trim()) {
      throw new AppError(400, "validation_error", "isbn is required");
    }
    result.isbn = data.isbn.trim();
  }

  if (!partial || data.name !== undefined) {
    if (typeof data.name !== "string" || !data.name.trim()) {
      throw new AppError(400, "validation_error", "name is required");
    }
    result.name = data.name.trim();
  }

  if (!partial || data.author !== undefined) {
    if (typeof data.author !== "string" || !data.author.trim()) {
      throw new AppError(400, "validation_error", "author is required");
    }
    result.author = data.author.trim();
  }

  if (!partial || data.pages !== undefined) {
    const pages = Number(data.pages);
    if (!Number.isInteger(pages) || pages < 1) {
      throw new AppError(400, "validation_error", "pages must be a positive integer");
    }
    result.pages = pages;
  }

  if (!partial || data.year !== undefined) {
    const year = Number(data.year);
    if (!Number.isInteger(year) || year < 0) {
      throw new AppError(400, "validation_error", "year must be a non-negative integer");
    }
    result.year = year;
  }

  if (!partial) {
    const required: (keyof BookInput)[] = ["isbn", "name", "author", "pages", "year"];
    for (const key of required) {
      if (result[key] === undefined) {
        throw new AppError(400, "validation_error", `${key} is required`);
      }
    }
  }

  return result;
}
