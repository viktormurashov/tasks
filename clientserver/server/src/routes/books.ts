import { Router } from "express";

import { bookStore } from "../storage/BookStore.js";
import { parseListQuery } from "../utils/listQuery.js";
import { parseBookInput } from "../validation/books.js";
import type { BookInput } from "../types.js";

export const booksRouter = Router();

booksRouter.get("/", (req, res) => {
  const result = bookStore.list(parseListQuery(req));
  res.json(result);
});

booksRouter.post("/", (req, res) => {
  const input = parseBookInput(req.body) as BookInput;
  const book = bookStore.create(input);
  res.status(201).json(book);
});

booksRouter.get("/:id/status", (req, res) => {
  const status = bookStore.getStatus(req.params.id);
  res.json(status);
});

booksRouter.get("/:id", (req, res) => {
  const book = bookStore.getByIsbn(req.params.id);
  res.json(book);
});

booksRouter.patch("/:id", (req, res) => {
  const patch = parseBookInput(req.body, true);
  const book = bookStore.update(req.params.id, patch);
  res.json(book);
});

booksRouter.delete("/:id", (req, res) => {
  const book = bookStore.softDelete(req.params.id);
  res.json(book);
});
