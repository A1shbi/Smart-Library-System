import React, { useState, useEffect, createContext } from 'react';
import './app.css';
import LoginForm from './components/LoginForm.jsx';
import RegisterForm from './components/RegisterForm.jsx';
import Navigation from './components/Navigation.jsx';
import BookCatalog from './components/BookCatalog.jsx';
import MyBooks from './components/MyBooks.jsx';
import Profile from './components/Profile.jsx';
import AdminPanel from './components/AdminPanel.jsx';


export const AuthContext = createContext();

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, email: 'admin@library.com', password: 'admin123', name: 'Admin User', isAdmin: true, borrowedBooks: [] },
    { id: 2, email: 'user@example.com', password: 'user123', name: 'Nurkeldi', isAdmin: false, borrowedBooks: [] }
  ]);

  const [books, setBooks] = useState([
    { id: 1, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', year: 1967, genre: 'Роман', available: true, isbn: '978-5-17-112539-7', cover: '📚', description: 'Один из самых загадочных романов XX века' },
    { id: 2, title: 'Война и мир', author: 'Лев Толстой', year: 1869, genre: 'Роман-эпопея', available: true, isbn: '978-5-17-070635-3', cover: '📖', description: 'Эпическое произведение о русском обществе' },
    { id: 3, title: '1984', author: 'Джордж Оруэлл', year: 1949, genre: 'Антиутопия', available: false, borrowedBy: 2, borrowedDate: '2024-01-15', returnDate: '2024-02-15', isbn: '978-5-17-103930-4', cover: '📕', description: 'Роман-предупреждение о тоталитаризме' },
    { id: 4, title: 'Преступление и наказание', author: 'Фёдор Достоевский', year: 1866, genre: 'Роман', available: true, isbn: '978-5-17-112540-3', cover: '📗', description: 'Психологический роман о моральном выборе' },
    { id: 5, title: 'Гарри Поттер и философский камень', author: 'Дж.К. Роулинг', year: 1997, genre: 'Фэнтези', available: true, isbn: '978-5-389-07435-4', cover: '📘', description: 'Начало магической саги' },
    { id: 6, title: 'Маленький принц', author: 'Антуан де Сент-Экзюпери', year: 1943, genre: 'Сказка', available: true, isbn: '978-5-699-95845-0', cover: '📙', description: 'Философская сказка для всех возрастов' },
    { id: 7, title: 'Три товарища', author: 'Эрих Мария Ремарк', year: 1936, genre: 'Роман', available: true, isbn: '978-5-17-114587-6', cover: '📓', description: 'История о дружбе и любви' },
    { id: 8, title: 'Цветы для Элджернона', author: 'Дэниел Киз', year: 1966, genre: 'Научная фантастика', available: true, isbn: '978-5-699-95847-4', cover: '📔', description: 'Трогательная история о разуме и чувствах' }
  ]);

  const [currentView, setCurrentView] = useState('login');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setCurrentView('catalog');
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const Notification = () => {
    if (!notification) return null;
    return <div className={`notification ${notification.type}`}>{notification.message}</div>;
  };

  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser }}>
      <div className="app">
        <Notification />
        {!currentUser ? (
          currentView === 'login' ? 
            <LoginForm setCurrentUser={setCurrentUser} setCurrentView={setCurrentView} users={users} showNotification={showNotification} /> :
            <RegisterForm setCurrentUser={setCurrentUser} setCurrentView={setCurrentView} users={users} setUsers={setUsers} showNotification={showNotification} />
        ) : (
          <>
            <Navigation currentView={currentView} setCurrentView={setCurrentView} currentUser={currentUser} setCurrentUser={setCurrentUser} showNotification={showNotification} />
            <div className="main-content">
              {currentView === 'catalog' && 
                <BookCatalog books={books} setBooks={setBooks} currentUser={currentUser} users={users} setUsers={setUsers} searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} showNotification={showNotification} />}
              {currentView === 'mybooks' && 
                <MyBooks books={books} setBooks={setBooks} currentUser={currentUser} users={users} setUsers={setUsers} showNotification={showNotification} setCurrentView={setCurrentView} />}
              {currentView === 'profile' && 
                <Profile currentUser={currentUser} books={books} />}
              {currentView === 'admin' && currentUser.isAdmin && 
                <AdminPanel books={books} setBooks={setBooks} users={users} setUsers={setUsers} showNotification={showNotification} />}
            </div>
          </>
        )}
      </div>
    </AuthContext.Provider>
  );
};

export default App;
