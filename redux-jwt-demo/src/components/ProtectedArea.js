// src/components/ProtectedArea.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../actions';

const ProtectedArea = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const token = useSelector((state) => state.token);
  const isAuthenticated = useSelector((state) => state.isAuthenticated);

  // If not logged in, show nothing
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div style={styles.wrapper}>
      <h2>Protected Area</h2>

      <p>
        Logged in as: <b>{user?.email}</b>
      </p>

      <h3>JWT Token (simulated)</h3>
      <code style={styles.code}>{token}</code>

      <h3>Example Authorization Header</h3>
      <code style={styles.code}>Authorization: Bearer {token}</code>

      <button style={styles.button} onClick={() => dispatch(logout())}>
        Logout
      </button>
    </div>
  );
};

const styles = {
  wrapper: {
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '24px',
    maxWidth: '600px',
    margin: '16px auto',
    background: '#181818',
    color: '#eee',
  },
  code: {
    display: 'block',
    padding: '8px',
    margin: '8px 0 16px',
    background: '#000',
    borderRadius: '8px',
    fontSize: '0.8rem',
    overflowX: 'auto',
  },
  button: {
    padding: '10px 16px',
    borderRadius: '8px',
    border: 'none',
    background: '#e53935',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default ProtectedArea;
