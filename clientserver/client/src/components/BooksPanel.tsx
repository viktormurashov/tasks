import { useCallback, useEffect, useState, type FormEvent } from "react";

import { booksApi } from "../api";
import type { Book, BookStatus } from "../types";

const emptyBook = {
  isbn: "",
  name: "",
  author: "",
  pages: 100,
  year: new Date().getFullYear(),
};

export function BooksPanel() {
  const [items, setItems] = useState<Book[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [take] = useState(8);
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("name");
  const [form, setForm] = useState(emptyBook);
  const [editing, setEditing] = useState<string | null>(null);
  const [status, setStatus] = useState<BookStatus | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await booksApi.list({ take, page, sort, filter });
      setItems(data.items);
      setTotal(data.total);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Load failed");
    } finally {
      setLoading(false);
    }
  }, [filter, page, sort, take]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      if (editing) {
        await booksApi.update(editing, {
          name: form.name,
          author: form.author,
          pages: form.pages,
          year: form.year,
        });
      } else {
        await booksApi.create(form);
      }
      setForm(emptyBook);
      setEditing(null);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    }
  };

  const startEdit = (book: Book) => {
    setEditing(book.isbn);
    setForm({
      isbn: book.isbn,
      name: book.name,
      author: book.author,
      pages: book.pages,
      year: book.year,
    });
  };

  const remove = async (isbn: string) => {
    if (!confirm(`Удалить книгу ${isbn}?`)) return;
    try {
      await booksApi.remove(isbn);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  };

  const showStatus = async (isbn: string) => {
    try {
      setStatus(await booksApi.status(isbn));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Status failed");
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / take));

  return (
    <section className="panel">
      <header className="panel__header">
        <h2>Книги</h2>
        <p className="muted">CRUD + статус выдачи (REST API)</p>
      </header>

      {error ? <p className="alert alert--error">{error}</p> : null}

      <div className="toolbar">
        <input
          placeholder="Фильтр по названию / автору / ISBN"
          value={filter}
          onChange={(e) => {
            setPage(1);
            setFilter(e.target.value);
          }}
        />
        <select
          value={sort}
          onChange={(e) => {
            setPage(1);
            setSort(e.target.value);
          }}
        >
          <option value="name">Название ↑</option>
          <option value="-name">Название ↓</option>
          <option value="year">Год ↑</option>
          <option value="-year">Год ↓</option>
          <option value="author">Автор ↑</option>
        </select>
        <button type="button" onClick={() => void load()} disabled={loading}>
          Обновить
        </button>
      </div>

      <div className="layout">
        <form className="card" onSubmit={(e) => void save(e)}>
          <h3>{editing ? "Редактировать" : "Добавить книгу"}</h3>
          <label>
            ISBN
            <input
              required
              disabled={Boolean(editing)}
              value={form.isbn}
              onChange={(e) => setForm({ ...form, isbn: e.target.value })}
            />
          </label>
          <label>
            Название
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            Автор
            <input
              required
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
            />
          </label>
          <label>
            Страниц
            <input
              type="number"
              min={1}
              required
              value={form.pages}
              onChange={(e) =>
                setForm({ ...form, pages: Number(e.target.value) })
              }
            />
          </label>
          <label>
            Год
            <input
              type="number"
              min={0}
              required
              value={form.year}
              onChange={(e) =>
                setForm({ ...form, year: Number(e.target.value) })
              }
            />
          </label>
          <div className="form-actions">
            <button type="submit">{editing ? "Сохранить" : "Создать"}</button>
            {editing ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setEditing(null);
                  setForm(emptyBook);
                }}
              >
                Отмена
              </button>
            ) : null}
          </div>
        </form>

        <section className="card table-wrap">
          {loading ? (
            <p className="muted">Загрузка…</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ISBN</th>
                  <th>Название</th>
                  <th>Автор</th>
                  <th>Стр.</th>
                  <th>Год</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((book) => (
                  <tr key={book.isbn}>
                    <td>{book.isbn}</td>
                    <td>{book.name}</td>
                    <td>{book.author}</td>
                    <td>{book.pages}</td>
                    <td>{book.year}</td>
                    <td className="actions">
                      <button type="button" onClick={() => startEdit(book)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void showStatus(book.isbn)}
                      >
                        Status
                      </button>
                      <button
                        type="button"
                        className="btn-danger"
                        onClick={() => void remove(book.isbn)}
                      >
                        Del
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="pager">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Prev
            </button>
            <span>
              {page} / {totalPages} ({total})
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </section>
      </div>

      {status ? (
        <section className="card status-card">
          <h3>Статус книги</h3>
          <ul>
            <li>Всего экз.: {status.total}</li>
            <li>Доступно: {status.available}</li>
            <li>Популярность: {status.popularity}</li>
            <li>
              Читатели:{" "}
              {status.readers.length
                ? status.readers.map((r) => r.id).join(", ")
                : "—"}
            </li>
          </ul>
          <button type="button" onClick={() => setStatus(null)}>
            Закрыть
          </button>
        </section>
      ) : null}
    </section>
  );
}

