// src/services/authService.js

// In a real app, this would call a backend API (e.g. via fetch or axios).
// Here we just simulate a login and "return" a fake JWT-like token.

export function fakeLoginApi(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Super simple hard-coded credentials for the demo
      if (email === 'test@example.com' && password === '123456') {
        // NOTE: This is NOT a real JWT, just a token-shaped string
        const fakeJwt =
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fakePayload.fakeSignature';

        resolve({
          user: { email },
          token: fakeJwt,
        });
      } else {
        reject(new Error('Invalid email or password.'));
      }
    }, 500); // delay just to feel like a real network call
  });
}
