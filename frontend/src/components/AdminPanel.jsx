import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../config";
import { Trash } from "lucide-react";

const AdminPanel = ({ showNotification }) => {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    year: new Date().getFullYear(),
    genre: "",
    isbn: "",
    description: "",
    coverFile: null,
  });

  useEffect(() => {
    fetchBooks();
    fetchUsers();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/books`);
      const data = await res.json();
      setBooks(data);
    } catch (error) {
      console.error("Кітаптарды жүктеу қатесі:", error);
      showNotification("Кітаптар жүктелмеді", "error");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/users`);
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Пайдаланушыларды жүктеу қатесі:", error);
      showNotification("Пайдаланушыларды жүктеу мүмкін болмады", "error");
    }
  };

const addBook = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    // 🔹 JSON деректі "book" ретінде Blob-пен қосамыз
    formData.append(
      "book",
      new Blob(
        [
          JSON.stringify({
            title: newBook.title,
            author: newBook.author,
            year: newBook.year,
            genre: newBook.genre,
            isbn: newBook.isbn,
            description: newBook.description,
            available: true,
          }),
        ],
        { type: "application/json" }
      )
    );

    // 🔹 Егер мұқаба таңдалған болса, оны қосамыз
    if (newBook.coverFile) {
      formData.append("cover", newBook.coverFile);
    }

    const res = await fetch(`${API_BASE_URL}/books`, {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      showNotification("Кітап сәтті қосылды!");
      setNewBook({
        title: "",
        author: "",
        year: new Date().getFullYear(),
        genre: "",
        isbn: "",
        description: "",
        coverFile: null,
      });
      setShowAddForm(false);
      fetchBooks();
    } else {
      showNotification("Кітап қосу қатесі", "error");
    }
  } catch (error) {
    console.error("Қосу қатесі:", error);
    showNotification("Серверге қосылу мүмкін болмады", "error");
  }
};

  const deleteBook = async (bookId) => {
    if (!window.confirm("Бұл кітапты шынымен жойғыңыз келе ме?")) return;
    try {
      await fetch(`${API_BASE_URL}/books/${bookId}`, { method: "DELETE" });
      showNotification("Кітап жойылды");
      fetchBooks();
    } catch (error) {
      console.error("Жою қатесі:", error);
      showNotification("Кітапты жою қатесі", "error");
    }
  };

  const totalBooks = books.length;
  const borrowedBooks = books.filter((b) => !b.available).length;
  const activeUsers = users.filter((u) =>
    books.some((b) => b.borrowedBy === u.id)
  ).length;

  return (
    <div className="admin-container">
      <h2>Басқару тақтасы</h2>

      <div className="admin-stats">
        <div className="stat-card">
          <p className="stat-value">{totalBooks}</p>
          <p className="stat-label">Жалпы кітаптар</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{borrowedBooks}</p>
          <p className="stat-label">Кітаптар берілді</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{users.length}</p>
          <p className="stat-label">Пайдаланушылар</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{activeUsers}</p>
          <p className="stat-label">Белсенді</p>
        </div>
      </div>

      <div className="admin-actions">
        <button
          className="btn btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "Болдырмау" : "Кітап қосу"}
        </button>
      </div>

      {showAddForm && (
        <div className="add-book-form">
          <h3>Жаңа кітап қосу</h3>
          <form onSubmit={addBook} encType="multipart/form-data">
            <input
              type="text"
              placeholder="Кітап атауы"
              value={newBook.title}
              onChange={(e) =>
                setNewBook({ ...newBook, title: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Автор"
              value={newBook.author}
              onChange={(e) =>
                setNewBook({ ...newBook, author: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Басылған жылы"
              value={newBook.year}
              onChange={(e) =>
                setNewBook({ ...newBook, year: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Жанр"
              value={newBook.genre}
              onChange={(e) =>
                setNewBook({ ...newBook, genre: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="ISBN"
              value={newBook.isbn}
              onChange={(e) =>
                setNewBook({ ...newBook, isbn: e.target.value })
              }
              required
            />
            <textarea
              placeholder="Сипаттама"
              value={newBook.description}
              onChange={(e) =>
                setNewBook({ ...newBook, description: e.target.value })
              }
              required
            />

            <label>Кітап мұқабасы:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setNewBook({ ...newBook, coverFile: e.target.files[0] })
              }
            />

            <button type="submit" className="btn btn-success">
              Кітап қосу
            </button>
          </form>
        </div>
      )}

      <div className="admin-books-list">
        <h3>Кітаптарды басқару</h3>
        <table className="books-table">
          <thead>
            <tr>
              <th>Мұқаба</th>
              <th>Аты</th>
              <th>Автор</th>
              <th>Статус</th>
              <th>Әрекет</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>
                  {book.cover ? (
                    <img
                      src={`http://localhost:8080${book.cover}`}
                      alt={book.title}
                      width="50"
                      height="60"
                      style={{ objectFit: "cover", borderRadius: "4px" }}
                    />
                  ) : (
                    "📕"
                  )}
                </td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>
                  <span
                    className={
                      book.available ? "status-available" : "status-borrowed"
                    }
                  >
                    {book.available ? "Қол жетімді" : "Берілген"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-small"
                    onClick={() => deleteBook(book.id)}
                  >
                    <Trash size={18} color="white" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-users-list">
        <h3>Жүйе пайдаланушылары</h3>
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Аты</th>
              <th>Email</th>
              <th>Рөл</th>
              <th>Кітаптар алынды</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const borrowedCount = books.filter(
                (b) => b.borrowedBy === user.id
              ).length;
              return (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    {user.isAdmin ? (
                      <span className="admin-badge">Админ</span>
                    ) : (
                      <span>Пайдаланушы</span>
                    )}
                  </td>
                  <td>{borrowedCount}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
