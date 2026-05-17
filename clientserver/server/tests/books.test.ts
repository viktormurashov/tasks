import request from "supertest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createApp } from "../src/app.js";
import { resetStores } from "../src/storage/reset.js";

describe("Books API", () => {
  beforeEach(() => {
    resetStores();
  });

  afterEach(() => {
    resetStores();
  });

  const app = () => createApp({ seed: false });

  it("POST /books creates a book", async () => {
    const res = await request(app())
      .post("/books")
      .send({
        isbn: "111",
        name: "Test",
        author: "Author",
        pages: 100,
        year: 2024,
      });

    expect(res.status).toBe(201);
    expect(res.body.isbn).toBe("111");
    expect(res.body.addedOn).toBeDefined();
  });

  it("GET /books supports pagination and filter", async () => {
    await request(app()).post("/books").send({
      isbn: "1",
      name: "Alpha",
      author: "A",
      pages: 1,
      year: 2020,
    });
    await request(app()).post("/books").send({
      isbn: "2",
      name: "Beta",
      author: "B",
      pages: 1,
      year: 2021,
    });

    const res = await request(app())
      .get("/books")
      .query({ take: 1, page: 1, filter: "alp", sort: "-name" });

    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(1);
    expect(res.body.items[0].name).toBe("Alpha");
    expect(res.body.total).toBe(1);
  });

  it("DELETE /books soft-deletes", async () => {
    await request(app()).post("/books").send({
      isbn: "del-1",
      name: "Del",
      author: "X",
      pages: 10,
      year: 2020,
    });

    const del = await request(app()).delete("/books/del-1");
    expect(del.status).toBe(200);
    expect(del.body.deleted).toBe(true);

    const get = await request(app()).get("/books/del-1");
    expect(get.status).toBe(404);
  });

  it("GET /books/:id/status reflects loans", async () => {
    await request(app()).post("/books").send({
      isbn: "loan-1",
      name: "Loan",
      author: "Y",
      pages: 50,
      year: 2019,
    });
    await request(app()).post("/readers").send({
      readerNumber: 5,
      name: "Reader",
      birthday: "2000-01-01T00:00:00.000Z",
    });

    await request(app()).post("/readers/5/books/loan-1");

    const status = await request(app()).get("/books/loan-1/status");
    expect(status.status).toBe(200);
    expect(status.body.available).toBe(0);
    expect(status.body.popularity).toBe(1);
    expect(status.body.readers).toEqual([{ id: "5" }]);
  });
});
