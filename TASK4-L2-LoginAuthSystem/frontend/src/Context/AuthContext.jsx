import { useMemo } from 'react';
import { authDataContext } from './authDataContext';

function AuthContext({ children }) {
  const value = useMemo(
    () => ({ serverUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000' }),
    [],
  );

  return (
    <authDataContext.Provider value={value}>
      {children}
    </authDataContext.Provider>
  );
}

export default AuthContext;