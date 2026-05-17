import { bookStore } from "./storage/BookStore.js";
import { readerStore } from "./storage/ReaderStore.js";

export function seedDemoData(): void {
  if (bookStore.list({ take: 1, page: 1, sortField: "name", sortDesc: false, filter: "" }).total > 0) {
    return;
  }

  bookStore.create({
    isbn: "978-5-389-12345-1",
    name: "Хроники Аквилонии",
    author: "Роберт Э. Говард",
    pages: 320,
    year: 2020,
  });
  bookStore.create({
    isbn: "978-5-389-12345-2",
    name: "Магия круга",
    author: "Терри Пратчетт",
    pages: 410,
    year: 2018,
  });
  bookStore.create({
    isbn: "978-5-389-12345-3",
    name: "Лук лучника",
    author: "Эльдар Степной",
    pages: 256,
    year: 2022,
  });

  readerStore.create({
    readerNumber: 1,
    name: "Артур Пендрагон",
    birthday: "1985-03-15T00:00:00.000Z",
  });
  readerStore.create({
    readerNumber: 2,
    name: "Гэндальф Серый",
    birthday: "1970-12-01T00:00:00.000Z",
  });
}
