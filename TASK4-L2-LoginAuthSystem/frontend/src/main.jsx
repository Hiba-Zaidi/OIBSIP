
import React from 'react';
import { createRoot } from 'react-dom/client';
import UserContext from './Context/UserContext.jsx';
import { BrowserRouter } from 'react-router-dom';

import AuthContext from './Context/AuthContext.jsx';
import App from './App.jsx';

import './index.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContext>
      <UserContext>
      <App />
      </UserContext>
    </AuthContext>
  </BrowserRouter>
);

