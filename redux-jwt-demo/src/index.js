import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App';
import store from './store';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    {/* Connect Redux to the whole React app */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
