export class AppError extends Error {
  readonly statusCode: number;
  readonly type: string;
  readonly data?: Record<string, unknown>;

  constructor(
    statusCode: number,
    type: string,
    message: string,
    data?: Record<string, unknown>,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.type = type;
    this.data = data;
  }
}
