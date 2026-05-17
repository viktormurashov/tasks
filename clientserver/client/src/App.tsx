import { useState } from "react";

import { BooksPanel } from "./components/BooksPanel";
import { ReadersPanel } from "./components/ReadersPanel";

type Tab = "books" | "readers";

export default function App() {
  const [tab, setTab] = useState<Tab>("books");

  return (
    <div className="app">
      <header className="app__header">
        <h1>RPG Library Admin</h1>
        <nav className="tabs">
          <button
            type="button"
            className={tab === "books" ? "tabs__btn tabs__btn--active" : "tabs__btn"}
            onClick={() => setTab("books")}
          >
            Книги
          </button>
          <button
            type="button"
            className={
              tab === "readers" ? "tabs__btn tabs__btn--active" : "tabs__btn"
            }
            onClick={() => setTab("readers")}
          >
            Читатели
          </button>
        </nav>
      </header>
      <main>{tab === "books" ? <BooksPanel /> : <ReadersPanel />}</main>
    </div>
  );
}
