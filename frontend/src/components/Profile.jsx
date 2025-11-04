import React from 'react';
import { Book, BookUp2, Star, UserRound } from "lucide-react";

const Profile = ({ currentUser, books }) => {
  const borrowedCount = books?.filter(b => b.borrowedBy === currentUser?.id)?.length || 0;
  const totalBorrowed = currentUser?.borrowedBooks?.length || 0;


  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar"><UserRound size={85} color="black" /></div>
          <div className="profile-info">
            <h2>{currentUser.name}</h2>
            <p>{currentUser.email}</p>
            {currentUser.isAdmin && <span className="admin-badge">Әкімші</span>}
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <h3><Book size={32} color="blue" /></h3>
            <p className="stat-value">{borrowedCount}</p>
            <p className="stat-label">Қазір кітаптар</p>
          </div>
          <div className="stat-card">
            <h3> <BookUp2 size={32} color="blue" /></h3>
            <p className="stat-value">{totalBorrowed}</p>
            <p className="stat-label">Жалпы оқылған</p>
          </div>
          <div className="stat-card">
            <h3> <Star size={32} color="blue" /></h3>
            <p className="stat-value">{currentUser.isAdmin ? '∞' : '5'}</p>
            <p className="stat-label">Кітап шегі</p>
          </div>
        </div>

        <div className="profile-section">
          {/* <h3>Статистиканы оқу</h3>
          <div className="reading-stats">
            <p>Сүйікті жанры: Роман</p>
            <p>Орташа оқу уақыты: 2 апта</p>
            <p>Күйі: Белсенді оқырман</p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Profile;
