import React, { useState } from 'react';
import { auth } from '../../firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Link } from 'react-router-dom';
import './AdminLogin.css';

/**
 * MOMO GLOBAL - ALPHA GATEWAY
 * Güvenli sistem erişim terminali.
 */
const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError('YETKİSİZ ERİŞİM: Kimlik bilgileri reddedildi.');
    }
  };

  return (
    <div className="login-gateway-container">
      {/* Arka plan efektleri için grid overlay */}
      <div className="gateway-overlay"></div>
      
      <div className="login-terminal-box fade-in">
        <header className="terminal-top">
          <div className="status-indicator">
            <span className="dot pulse-red"></span>
            SİSTEM KİLİTLİ
          </div>
          <span className="version-tag">v5.0.1</span>
        </header>

        <section className="login-form-area">
          <h2>TERMİNAL GİRİŞİ</h2>
          <p className="welcome-msg">Operatör yetkilendirmesi bekleniyor...</p>

          <form onSubmit={handleLogin}>
            <div className="t-input-group">
              <label>YÖNETİCİ KİMLİĞİ</label>
              <input 
                type="email" 
                placeholder="admin@momo.com" 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>

            <div className="t-input-group">
              <label>GÜVENLİK ANAHTARI</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>

            {error && <div className="terminal-error">{error}</div>}

            <button type="submit" className="access-btn">TERMİNALİ AÇ</button>
          </form>
        </section>

        <footer className="terminal-footer">
          <Link to="/" className="exit-link">← KAMU ARAYÜZÜNE DÖN</Link>
        </footer>
      </div>
    </div>
  );
};

export default AdminLogin;