import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config.jsx";

const MyBooks = ({ currentUser, showNotification, setCurrentView }) => {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/books`);
      const myBooks = res.data.filter((book) => book.borrowedBy === currentUser.id);
      setBooks(myBooks);
    } catch {
      showNotification("Қате: кітаптар жүктелмеді", "error");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const returnBook = async (bookId) => {
    try {
      await axios.post(`${API_BASE_URL}/books/${bookId}/return/${currentUser.id}`);
      showNotification("Кітап сәтті қайтарылды!");
      fetchBooks();
    } catch {
      showNotification("Қате: кітапты қайтару мүмкін емес", "error");
    }
  };

  const extendBook = async (bookId) => {
    try {
      const book = books.find((b) => b.id === bookId);
      const newReturnDate = new Date(book.returnDate);
      newReturnDate.setDate(newReturnDate.getDate() + 14);

      const updatedBook = { ...book, returnDate: newReturnDate.toISOString().split("T")[0] };
      await axios.post(`${API_BASE_URL}/books/${bookId}/extend/${currentUser.id}`);


      showNotification("Мерзім 14 күнге ұзартылды!");
      fetchBooks();
    } catch {
      showNotification("Қате: ұзарту мүмкін болмады", "error");
    }
  };

  return (
    <div className="my-books-container">
      <h2>Менің кітаптарым</h2>
      {books.length === 0 ? (
        <div className="empty-state">
          <p>Сізде әлі алынған кітаптар жоқ.</p>
          <button className="btn btn-primary" onClick={() => setCurrentView("catalog")}>
            Каталогқа өтіңіз
          </button>
        </div>
      ) : (
        <div className="borrowed-books-list">
          {books.map((book) => {
            const daysLeft = Math.ceil(
              (new Date(book.returnDate) - new Date()) / (1000 * 60 * 60 * 24)
            );
            const isOverdue = daysLeft < 0;

            return (
              <div
                key={book.id}
                className={`borrowed-book-card ${isOverdue ? "overdue" : ""}`}
              >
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

                <div className="book-details">
                  <h3>{book.title}</h3>
                  <p className="author">{book.author}</p>
                  <div className="dates">
                    <p>Алынған:{book.borrowedDate}</p>
                    <p>Қайтару:{book.returnDate}</p>
                    <p
                      className={`days-left ${
                        isOverdue ? "overdue" : daysLeft <= 3 ? "warning" : ""
                      }`}
                    >
                      {isOverdue
                        ? `Мерзімі өткен: ${Math.abs(daysLeft)} күнге!`
                        : `Қалған күндер: ${daysLeft}`}
                    </p>
                  </div>
                  <div className="book-actions">
                    <button
                      className="btn btn-success"
                      onClick={() => returnBook(book.id)}
                    >
                      Қайтару
                    </button>
                    {!isOverdue && (
                      <button
                        className="btn btn-secondary"
                        onClick={() => extendBook(book.id)}
                      >
                        Ұзарту
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBooks;
