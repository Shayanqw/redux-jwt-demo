// src/actions.js

// 3 - ACTIONS (plain JS objects describing WHAT happened)

export const loginSuccess = (user, token) => ({
  type: 'LOGIN_SUCCESS',
  payload: { user, token },
});

export const loginFailure = (message) => ({
  type: 'LOGIN_FAILURE',
  payload: message,
});

export const logout = () => ({
  type: 'LOGOUT',
});
