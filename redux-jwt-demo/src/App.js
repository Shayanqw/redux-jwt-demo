// src/App.js
import React from 'react';
import LoginForm from './components/LoginForm';
import ProtectedArea from './components/ProtectedArea';

const App = () => {
  return (
    <div style={styles.page}>
      <h1 style={styles.header}>Redux + JWT Demo</h1>
      <p style={styles.subtitle}>
        A simple demonstration of Redux state, actions, dispatch, and JWT concept.
      </p>

      {/* Login form always visible */}
      <LoginForm />

      {/* Protected area only appears if authenticated */}
      <ProtectedArea />
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'radial-gradient(circle at top, #222 0%, #000 55%)',
    color: '#fff',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    padding: '32px 16px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '8px',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: '24px',
    color: '#ccc',
    fontSize: '0.9rem',
  },
};

export default App;
