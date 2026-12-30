# TASK4-L2-LoginAuthSystem — Airbnb-Inspired Login & Auth System

A full-stack authentication system built as part of the **OIBSIP** repository, featuring an Airbnb-inspired UI with Sign Up, Login, Logout, and protected/authenticated user flows.

## Features

- **Airbnb-Inspired Frontend:** React + Vite interface with `HomePage`, `LoginPage`, `SignUpPage`, and `Nav` components.
- **Authentication Flows:** Sign up, login, logout, and current-user lookup wired through React Context (`AuthContext`, `authDataContext`, `UserContext`).
- **Toast Notifications & Icons:** User feedback via `react-toastify` and UI icons via `lucide-react` and `react-icons`.
- **Express + MongoDB Backend:** Modular routing (`auth.routes.js`, `user.routes.js`), controllers, auth middleware (`isAuth.js`), token utilities (`config/token.js`), and Mongoose database setup (`config/db.js`).
- **Custom Assets:** Visual media in `frontend/src/assets` and `frontend/src/pages` (including `signupBG.avif`).

## Project Structure

```text
TASK4-L2-LoginAuthSystem/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── token.js
│   ├── controller/
│   │   ├── auth.controller.js
│   │   └── user.controller.js
│   ├── middleware/
│   │   └── isAuth.js
│   ├── model/
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── user.routes.js
│   ├── index.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── Component/
    │   │   └── Nav.jsx
    │   ├── Context/
    │   │   ├── AuthContext.jsx
    │   │   ├── authDataContext.js
    │   │   └── UserContext.jsx
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── Login.jsx
    │   │   ├── SignUpPage.jsx
    │   │   └── signupBG.avif
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js