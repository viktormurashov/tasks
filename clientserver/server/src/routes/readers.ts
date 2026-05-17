import { Router } from "express";

import { bookStore } from "../storage/BookStore.js";
import { readerStore } from "../storage/ReaderStore.js";
import { parseListQuery } from "../utils/listQuery.js";
import { parseReaderId, parseReaderInput } from "../validation/readers.js";
import type { ReaderInput } from "../types.js";

export const readersRouter = Router();

readersRouter.get("/", (req, res) => {
  const result = readerStore.list(parseListQuery(req));
  res.json(result);
});

readersRouter.post("/", (req, res) => {
  const input = parseReaderInput(req.body) as ReaderInput;
  const reader = readerStore.create(input);
  res.status(201).json(reader);
});

readersRouter.get("/:id/status", (req, res) => {
  const readerNumber = parseReaderId(req.params.id);
  const status = readerStore.getStatus(readerNumber);
  res.json(status);
});

readersRouter.get("/:id", (req, res) => {
  const reader = readerStore.getById(parseReaderId(req.params.id));
  res.json(reader);
});

readersRouter.patch("/:id", (req, res) => {
  const readerNumber = parseReaderId(req.params.id);
  const patch = parseReaderInput(req.body, true);
  const reader = readerStore.update(readerNumber, patch);
  res.json(reader);
});

readersRouter.delete("/:id", (req, res) => {
  const reader = readerStore.softDelete(parseReaderId(req.params.id));
  res.json(reader);
});

readersRouter.post("/:id/books/:bookId", (req, res) => {
  const readerNumber = parseReaderId(req.params.id);
  const isbn = req.params.bookId;
  bookStore.loan(isbn, readerNumber);
  readerStore.recordLoan(readerNumber);
  res.status(201).json({
    readerNumber,
    isbn,
    status: bookStore.getStatus(isbn),
  });
});

readersRouter.delete("/:id/books/:bookId", (req, res) => {
  const readerNumber = parseReaderId(req.params.id);
  const isbn = req.params.bookId;
  bookStore.returnBook(isbn, readerNumber);
  res.json({
    readerNumber,
    isbn,
    status: bookStore.getStatus(isbn),
  });
});
