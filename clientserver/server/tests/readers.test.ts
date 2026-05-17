import request from "supertest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createApp } from "../src/app.js";
import { resetStores } from "../src/storage/reset.js";

describe("Readers API", () => {
  beforeEach(() => resetStores());
  afterEach(() => resetStores());

  const app = () => createApp({ seed: false });

  async function createBook(isbn: string) {
    await request(app()).post("/books").send({
      isbn,
      name: `Book ${isbn}`,
      author: "Author",
      pages: 100,
      year: 2020,
    });
  }

  async function createReader(id: number) {
    await request(app()).post("/readers").send({
      readerNumber: id,
      name: `Reader ${id}`,
      birthday: "1990-05-05T00:00:00.000Z",
    });
  }

  it("POST take returns 409 when book unavailable", async () => {
    await createBook("b1");
    await createReader(1);
    await createReader(2);

    await request(app()).post("/readers/1/books/b1").expect(201);
    const conflict = await request(app()).post("/readers/2/books/b1");
    expect(conflict.status).toBe(409);
    expect(conflict.body.type).toBe("conflict");
  });

  it("DELETE return releases the book", async () => {
    await createBook("b2");
    await createReader(3);

    await request(app()).post("/readers/3/books/b2").expect(201);
    await request(app()).delete("/readers/3/books/b2").expect(200);

    const status = await request(app()).get("/books/b2/status");
    expect(status.body.available).toBe(1);
  });

  it("GET /readers/:id/status shows rating and books", async () => {
    await createBook("b3");
    await createReader(4);

    await request(app()).post("/readers/4/books/b3");

    const status = await request(app()).get("/readers/4/status");
    expect(status.status).toBe(200);
    expect(status.body.rating).toBe(1);
    expect(status.body.books).toEqual([{ isbn: "b3" }]);
  });
});
