import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config.jsx";

const BookCatalog = ({ currentUser, showNotification }) => {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/books`)
      .then((res) => setBooks(res.data))
      .catch(() => showNotification("Кітаптар жүктелді", "error"));
  }, []);

  const genres = ["all", ...new Set(books.map((book) => book.genre))];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "all" || book.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const borrowBook = async (bookId) => {
    try {
      await axios.post(`${API_BASE_URL}/books/${bookId}/borrow/${currentUser.id}`);
      showNotification("Кітап сатылды!");
      const updated = await axios.get(`${API_BASE_URL}/books`);
      setBooks(updated.data);
    } catch {
      showNotification("Қате: кітап алу мүмкін емес", "error");
    }
  };

  return (
    <div className="catalog-container">
      <div className="catalog-header">
        <h2>Кітап каталогы</h2>
        <div className="search-filters">
          <input
            type="text"
            className="search-input"
            placeholder="Тақырып немесе автор бойынша іздеу..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="genre-filter"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            <option value="all">Барлық жанрлар</option>
            {genres.slice(1).map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="books-grid">
        {filteredBooks.map((book) => (
          <div key={book.id} className="book-card">
                      <div className="book-cover">
            {book.cover ? (
              <img
                src={`http://localhost:8080${book.cover}`}
                alt={book.title}
                width="100"
                height="140"
                style={{ objectFit: "cover", borderRadius: "6px" }}
              />
            ) : (
              "📘"
            )}
          </div>

            <div className="book-info">
              <h3>{book.title}</h3>
              <p className="author">{book.author}</p>
              <p className="genre">
                {book.genre} • {book.year}
              </p>
              <p className="isbn">ISBN: {book.isbn}</p>
              <p className="description">{book.description}</p>
              <div className="book-status">
                {book.available ? (
                  <span className="status-available">Қол жетімді</span>
                ) : (
                  <span className="status-borrowed">{book.returnDate}</span>
                )}
              </div>
              {book.available && (
                <button
                  className="btn btn-primary"
                  onClick={() => borrowBook(book.id)}
                >
                  Кітап алыңыз
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="empty-state">
          <p>Кітаптар табылмады</p>
        </div>
      )}
    </div>
  );
};

export default BookCatalog;
