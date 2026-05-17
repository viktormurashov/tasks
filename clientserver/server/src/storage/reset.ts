import { bookStore } from "./BookStore.js";
import { readerStore } from "./ReaderStore.js";

export function resetStores(): void {
  bookStore.reset();
  readerStore.reset();
}
