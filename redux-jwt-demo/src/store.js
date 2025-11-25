// src/store.js
import { createStore } from 'redux';
import { authReducer } from './authReducer';

// 1 - STORE
const store = createStore(
  authReducer,
  // optional: enable Redux DevTools if your browser has it
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// 5 - SUBSCRIBE
store.subscribe(() => {
  console.log('Redux state changed:', store.getState());
});

export default store;
