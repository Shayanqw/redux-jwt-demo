# Redux + JWT Demo (Lab Exercise 10)

This project demonstrates the core concepts of Redux (state, store, reducer, actions, dispatch, subscribe) and the JWT authentication flow using a simulated login system.  
This work is created as part of COMP3123 Lab Exercise 10.

---

## 🔹 What the App Does
- User logs in using test credentials.
- A fake backend returns a JWT-like token.
- Redux stores:
  - `user`
  - `token`
  - `isAuthenticated`
  - `error`
- Protected area becomes visible *only* when logged in.
- Logout clears Redux state.

This app showcases the entire Redux data flow from Action → Reducer → Store → Component.

---

## 🧩 Redux Concepts Demonstrated

### **0 — State**
Defined in `authReducer.js` as `initialState`:
- user  
- token  
- isAuthenticated  
- error  

### **1 — Store**
Created in `store.js` using `createStore(authReducer)`.

### **2 — Reducer**
`authReducer` updates state based on:
- `LOGIN_SUCCESS`
- `LOGIN_FAILURE`
- `LOGOUT`

### **3 — Actions**
Located in `actions.js`, representing events in the app.

### **4 — Dispatch**
Components dispatch login/logout actions using `useDispatch()`.

### **5 — Subscribe**
`store.subscribe()` logs state changes in the console.

---

## 🔐 JWT Concept
JWT (JSON Web Token) is normally issued by a backend API after authentication.

In this project:
- `authService.js` simulates a backend.
- If credentials match (`test@example.com` / `123456`), it returns:
  - a simulated JWT string  
  - a user object  
- The token is stored inside Redux.
- The protected component displays:
  - the JWT  
  - an example Authorization header:

Authorization: Bearer <token>


This demonstrates how JWT is used for protected endpoints.

---

## ▶️ How to Run



npm install
npm start


Open the browser at:

**http://localhost:3000**

---

## 🧪 Test Credentials


Email: test@example.com

Password: 123456


---

## 📸 Screenshots

Include the following in your submission:

1. **Login screen**  
2. **Protected screen (shows JWT + Authorization header)**  
3. Optional: Redux DevTools showing state

---

## 📁 GitHub Repository
(Add your repo link here, e.g.)  
https://github.com/YOUR-USERNAME/redux-jwt-demo

---