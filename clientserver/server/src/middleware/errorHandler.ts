import type { ErrorRequestHandler } from "express";

import { AppError } from "../errors/AppError.js";
import type { ErrorBody } from "../types.js";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const isDev = process.env.NODE_ENV !== "production";

  if (err instanceof AppError) {
    const body: ErrorBody = {
      type: err.type,
      message: err.message,
      data: err.data,
    };
    if (isDev && err.stack) {
      body.stack = err.stack;
    }
    res.status(err.statusCode).json(body);
    return;
  }

  const body: ErrorBody = {
    type: "internal_error",
    message: err instanceof Error ? err.message : "Unknown error",
  };
  if (isDev && err instanceof Error && err.stack) {
    body.stack = err.stack;
  }
  res.status(500).json(body);
};
