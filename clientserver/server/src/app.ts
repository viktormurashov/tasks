import cors from "cors";
import express from "express";

import { errorHandler } from "./middleware/errorHandler.js";
import { booksRouter } from "./routes/books.js";
import { readersRouter } from "./routes/readers.js";
import { seedDemoData } from "./seed.js";

export function createApp(options: { seed?: boolean } = {}) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/books", booksRouter);
  app.use("/readers", readersRouter);

  if (options.seed !== false) {
    seedDemoData();
  }

  app.use(errorHandler);

  return app;
}
