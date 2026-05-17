import { AppError } from "../errors/AppError.js";
import type { ReaderInput } from "../types.js";

export function parseReaderInput(
  body: unknown,
  partial = false,
): Partial<ReaderInput> {
  if (typeof body !== "object" || body === null) {
    throw new AppError(400, "validation_error", "Invalid request body");
  }

  const data = body as Record<string, unknown>;
  const result: Partial<ReaderInput> = {};

  if (!partial || data.readerNumber !== undefined) {
    const readerNumber = Number(data.readerNumber);
    if (!Number.isInteger(readerNumber) || readerNumber < 1) {
      throw new AppError(
        400,
        "validation_error",
        "readerNumber must be a positive integer",
      );
    }
    result.readerNumber = readerNumber;
  }

  if (!partial || data.name !== undefined) {
    if (typeof data.name !== "string" || !data.name.trim()) {
      throw new AppError(400, "validation_error", "name is required");
    }
    result.name = data.name.trim();
  }

  if (!partial || data.birthday !== undefined) {
    if (typeof data.birthday !== "string" || Number.isNaN(Date.parse(data.birthday))) {
      throw new AppError(400, "validation_error", "birthday must be a valid datetime");
    }
    result.birthday = new Date(data.birthday).toISOString();
  }

  if (!partial) {
    const required: (keyof ReaderInput)[] = ["readerNumber", "name", "birthday"];
    for (const key of required) {
      if (result[key] === undefined) {
        throw new AppError(400, "validation_error", `${key} is required`);
      }
    }
  }

  return result;
}

export function parseReaderId(param: string): number {
  const id = Number(param);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError(400, "validation_error", "Invalid reader id");
  }
  return id;
}
