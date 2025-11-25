// src/components/LoginForm.js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess, loginFailure } from '../actions';
import { fakeLoginApi } from '../services/authService';

const LoginForm = () => {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);

  const error = useSelector((state) => state.error);
  const isAuthenticated = useSelector((state) => state.isAuthenticated);

  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { user, token } = await fakeLoginApi(email, password);

      // 4 - DISPATCH
      dispatch(loginSuccess(user, token));
    } catch (err) {
      dispatch(loginFailure(err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Login (Redux + JWT Demo)</h2>

      {isAuthenticated && (
        <p style={{ color: 'lime', marginBottom: '8px' }}>
          You are logged in.
        </p>
      )}

      {error && (
        <p style={{ color: 'red', marginBottom: '8px' }}>
          Error: {error}
        </p>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
        </label>

        <label style={styles.label}>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
        </label>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Logging in…' : 'Login'}
        </button>
      </form>

      <p style={styles.hint}>
        Test with: <b>test@example.com</b> / <b>123456</b>
      </p>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '24px',
    maxWidth: '400px',
    margin: '16px auto',
    background: '#111',
    color: '#eee',
    boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
  },
  title: { textAlign: 'center', marginBottom: '16px' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  label: { display: 'flex', flexDirection: 'column', fontSize: '0.9rem' },
  input: {
    padding: '8px 10px',
    marginTop: '4px',
    borderRadius: '8px',
    border: '1px solid #444',
    background: '#222',
    color: '#eee',
  },
  button: {
    padding: '10px',
    borderRadius: '8px',
    background: '#4caf50',
    border: 'none',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  hint: {
    marginTop: '12px',
    textAlign: 'center',
    fontSize: '0.8rem',
    color: '#aaa',
  },
};

export default LoginForm;
