
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/HomePage.jsx';
import Login from './pages/Login.jsx';
import SignUp from './pages/SignUpPage.jsx';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
      <ToastContainer />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

export default App;

