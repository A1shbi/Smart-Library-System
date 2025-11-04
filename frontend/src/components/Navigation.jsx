import React from 'react';

const Navigation = ({ currentView, setCurrentView, currentUser, setCurrentUser, showNotification }) => (
  <nav className="navbar">
    <div className="nav-brand"><h1>Smart Library</h1></div>
    <div className="nav-menu">
      <button className={currentView === 'catalog' ? 'nav-item active' : 'nav-item'} onClick={() => setCurrentView('catalog')}>Каталог</button>
      <button className={currentView === 'mybooks' ? 'nav-item active' : 'nav-item'} onClick={() => setCurrentView('mybooks')}>Менің кітаптарым</button>
      {currentUser?.isAdmin && <button className={currentView === 'admin' ? 'nav-item active' : 'nav-item'} onClick={() => setCurrentView('admin')}>Бақылау</button>}
      <button className={currentView === 'profile' ? 'nav-item active' : 'nav-item'} onClick={() => setCurrentView('profile')}>{currentUser?.name}</button>
      <button className="nav-item logout" onClick={() => { setCurrentUser(null); setCurrentView('login'); showNotification('Вы вышли из системы'); }}>Шығу</button>
    </div>
  </nav>
);

export default Navigation;
