import { useCallback, useEffect, useState, type FormEvent } from "react";

import { booksApi, readersApi } from "../api";
import type { Book, Reader, ReaderStatus } from "../types";

const emptyReader = {
  readerNumber: 1,
  name: "",
  birthday: new Date().toISOString().slice(0, 10),
};

export function ReadersPanel() {
  const [items, setItems] = useState<Reader[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [take] = useState(8);
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("name");
  const [form, setForm] = useState(emptyReader);
  const [editing, setEditing] = useState<number | null>(null);
  const [status, setStatus] = useState<ReaderStatus | null>(null);
  const [statusReaderId, setStatusReaderId] = useState<number | null>(null);
  const [loanReader, setLoanReader] = useState("");
  const [loanIsbn, setLoanIsbn] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [readers, bookList] = await Promise.all([
        readersApi.list({ take, page, sort, filter }),
        booksApi.list({ take: 100, page: 1, sort: "name" }),
      ]);
      setItems(readers.items);
      setTotal(readers.total);
      setBooks(bookList.items);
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
      const birthday = new Date(form.birthday).toISOString();
      if (editing !== null) {
        await readersApi.update(editing, {
          name: form.name,
          birthday,
        });
      } else {
        await readersApi.create({
          readerNumber: form.readerNumber,
          name: form.name,
          birthday,
        });
      }
      setForm(emptyReader);
      setEditing(null);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    }
  };

  const startEdit = (reader: Reader) => {
    setEditing(reader.readerNumber);
    setForm({
      readerNumber: reader.readerNumber,
      name: reader.name,
      birthday: reader.birthday.slice(0, 10),
    });
  };

  const remove = async (id: number) => {
    if (!confirm(`Удалить читателя #${id}?`)) return;
    try {
      await readersApi.remove(id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  };

  const showStatus = async (id: number) => {
    try {
      setStatusReaderId(id);
      setLoanReader(String(id));
      setStatus(await readersApi.status(id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Status failed");
    }
  };

  const takeBook = async () => {
    const readerId = Number(loanReader);
    if (!readerId || !loanIsbn) return;
    setError("");
    try {
      await readersApi.takeBook(readerId, loanIsbn);
      setLoanIsbn("");
      await load();
      setStatus(await readersApi.status(readerId));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Take failed");
    }
  };

  const returnBook = async (readerId: number, isbn: string) => {
    setError("");
    try {
      await readersApi.returnBook(readerId, isbn);
      await load();
      setStatus(await readersApi.status(readerId));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Return failed");
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / take));

  return (
    <section className="panel">
      <header className="panel__header">
        <h2>Читатели</h2>
        <p className="muted">CRUD + выдача и возврат книг</p>
      </header>

      {error ? <p className="alert alert--error">{error}</p> : null}

      <section className="toolbar">
        <input
          placeholder="Фильтр по имени / номеру"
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
          <option value="name">Имя ↑</option>
          <option value="-name">Имя ↓</option>
          <option value="readerNumber">Номер ↑</option>
          <option value="-readerNumber">Номер ↓</option>
        </select>
        <button type="button" onClick={() => void load()} disabled={loading}>
          Обновить
        </button>
      </section>

      <section className="layout">
        <form className="card" onSubmit={(e) => void save(e)}>
          <h3>{editing !== null ? "Редактировать" : "Добавить читателя"}</h3>
          <label>
            Номер
            <input
              type="number"
              min={1}
              required
              disabled={editing !== null}
              value={form.readerNumber}
              onChange={(e) =>
                setForm({ ...form, readerNumber: Number(e.target.value) })
              }
            />
          </label>
          <label>
            Имя
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            День рождения
            <input
              type="date"
              required
              value={form.birthday}
              onChange={(e) => setForm({ ...form, birthday: e.target.value })}
            />
          </label>
          <section className="form-actions">
            <button type="submit">
              {editing !== null ? "Сохранить" : "Создать"}
            </button>
            {editing !== null ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setEditing(null);
                  setForm(emptyReader);
                }}
              >
                Отмена
              </button>
            ) : null}
          </section>
        </form>

        <section className="card table-wrap">
          {loading ? (
            <p className="muted">Загрузка…</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Имя</th>
                  <th>День рождения</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((reader) => (
                  <tr key={reader.readerNumber}>
                    <td>{reader.readerNumber}</td>
                    <td>{reader.name}</td>
                    <td>{reader.birthday.slice(0, 10)}</td>
                    <td className="actions">
                      <button type="button" onClick={() => startEdit(reader)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void showStatus(reader.readerNumber)}
                      >
                        Status
                      </button>
                      <button
                        type="button"
                        className="btn-danger"
                        onClick={() => void remove(reader.readerNumber)}
                      >
                        Del
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <section className="pager">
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
          </section>
        </section>
      </section>

      <section className="card loan-card">
        <h3>Выдача книги</h3>
        <section className="loan-form">
          <select
            value={loanReader}
            onChange={(e) => setLoanReader(e.target.value)}
          >
            <option value="">Читатель</option>
            {items.map((r) => (
              <option key={r.readerNumber} value={r.readerNumber}>
                #{r.readerNumber} {r.name}
              </option>
            ))}
          </select>
          <select value={loanIsbn} onChange={(e) => setLoanIsbn(e.target.value)}>
            <option value="">Книга (ISBN)</option>
            {books.map((b) => (
              <option key={b.isbn} value={b.isbn}>
                {b.isbn} — {b.name}
              </option>
            ))}
          </select>
          <button type="button" onClick={() => void takeBook()}>
            Выдать
          </button>
        </section>
      </section>

      {status ? (
        <section className="card status-card">
          <h3>Статус читателя</h3>
          <p>Рейтинг (всего выдач): {status.rating}</p>
          <p>Книги на руках:</p>
          <ul>
            {status.books.length === 0 ? (
              <li>—</li>
            ) : (
              status.books.map((b) => (
                <li key={b.isbn}>
                  {b.isbn}{" "}
                  <button
                    type="button"
                    onClick={() =>
                      void returnBook(statusReaderId ?? 0, b.isbn)
                    }
                  >
                    Вернуть
                  </button>
                </li>
              ))
            )}
          </ul>
          <button type="button" onClick={() => setStatus(null)}>
            Закрыть
          </button>
        </section>
      ) : null}
    </section>
  );
}
