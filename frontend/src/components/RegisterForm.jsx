import React, { useState } from 'react';
import { API_BASE_URL } from '../config';

const RegisterForm = ({ setCurrentUser, setCurrentView, showNotification }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      showNotification('Құпия сөздер сәйкес келмейді', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      if (response.ok) {
        const user = await response.json();
        setCurrentUser(user);
        setCurrentView('catalog');
        showNotification('Тіркелу сәтті өтті! Қош келдіңіз!');
      } else {
        const errorText = await response.text();
        showNotification(errorText || 'Тіркеу қатесі', 'error');
      }
    } catch (error) {
      console.error('Қосылу қатесі:', error);
      showNotification('Серверге қосылу мүмкін болмады', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Тіркеу</h2>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Аты"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Құпия сөз"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Құпия сөзіңізді растаңыз"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            required
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Тіркелу...' : 'Тіркелу'}
          </button>
        </form>
        <p>
          Есептік жазбаңыз бар ма?{' '}
          <span onClick={() => setCurrentView('login')} className="link">
            Жүйеге кіру
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
