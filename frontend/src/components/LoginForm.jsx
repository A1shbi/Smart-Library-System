import React, { useState } from 'react';
import { API_BASE_URL } from '../config';

const LoginForm = ({ setCurrentUser, setCurrentView, showNotification }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const user = await response.json();
        setCurrentUser(user);

        if (user.isAdmin) {
          setCurrentView('admin'); 
          showNotification(`Қош келдіңіз, Админ${user.name}!`, 'success');
        } else {
          setCurrentView('catalog');
          showNotification(`Қош келдіңіз,${user.name}!`, 'success');
        }

      } else {
        const errorText = await response.text();
        showNotification(errorText || 'Жүйеге кіру қатесі', 'error');
      }
    } catch (error) {
      console.error('Қосу қатесі:', error);
      showNotification('Серверге қосылу мүмкін болмады', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Кітапханаға кіру</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Құпия сөз"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Кіру...' : 'Жүйеге кіру'}
          </button>
        </form>

        <p>
          Есептік жазбаңыз жоқ па?{' '}
          <span
            onClick={() => setCurrentView('register')}
            className="link"
          >
            Тіркелу
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
