import type { Request } from "express";

export interface ListQueryOptions {
  take: number;
  page: number;
  sortField: string;
  sortDesc: boolean;
  filter: string;
  limit?: number;
}

const DEFAULT_TAKE = 10;
const MAX_TAKE = 100;

export function parseListQuery(req: Request): ListQueryOptions {
  const takeRaw = Number(req.query.take);
  const pageRaw = Number(req.query.page);
  const limitRaw =
    req.query.limit !== undefined ? Number(req.query.limit) : undefined;

  const take =
    Number.isFinite(takeRaw) && takeRaw > 0
      ? Math.min(takeRaw, MAX_TAKE)
      : DEFAULT_TAKE;
  const page =
    Number.isFinite(pageRaw) && pageRaw > 0 ? Math.floor(pageRaw) : 1;

  const sortRaw = String(req.query.sort ?? "name");
  const sortDesc = sortRaw.startsWith("-");
  const sortField = sortDesc ? sortRaw.slice(1) : sortRaw;

  const filter =
    req.query.filter !== undefined ? String(req.query.filter).trim() : "";

  const limit =
    limitRaw !== undefined && Number.isFinite(limitRaw) && limitRaw >= 0
      ? Math.floor(limitRaw)
      : undefined;

  return { take, page, sortField, sortDesc, filter, limit };
}

export function paginate<T>(
  items: T[],
  options: ListQueryOptions,
): { items: T[]; total: number; page: number; take: number } {
  let working = items;

  if (options.limit !== undefined) {
    working = working.slice(0, options.limit);
  }

  const total = working.length;
  const start = (options.page - 1) * options.take;
  const pageItems = working.slice(start, start + options.take);

  return { items: pageItems, total, page: options.page, take: options.take };
}

export function matchesFilter(
  values: string[],
  filter: string,
): boolean {
  if (!filter) {
    return true;
  }
  const needle = filter.toLowerCase();
  return values.some((value) => value.toLowerCase().includes(needle));
}

export function compareValues(
  left: string | number,
  right: string | number,
): number {
  if (typeof left === "number" && typeof right === "number") {
    return left - right;
  }
  return String(left).localeCompare(String(right), undefined, {
    sensitivity: "base",
  });
}
