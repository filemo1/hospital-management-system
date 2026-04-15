import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('hospital_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const checkSocialLogin = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('auth') === 'success') {
        try {
          const res = await fetch('http://localhost:3001/api/users/me', { credentials: 'include' });
          if (res.ok) {
            const data = await res.json();
            if (data.user) {
              const userData = {
                id: data.user._id,
                name: data.user.name,
                email: data.user.email,
                role: 'Administrator'
              };
              setUser(userData);
              localStorage.setItem('hospital_user', JSON.stringify(userData));
            }
          }
        } catch (error) {
          console.error('Social login check failed');
        }
      }
    };

    checkSocialLogin();
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await fetch('http://localhost:3001/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'Login failed' };
      }

      const userData = {
        id: data.user._id,
        name: data.user.name,
        email: data.user.email,
        role: 'Administrator'
      };
      setUser(userData);
      localStorage.setItem('hospital_user', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Unable to connect to server' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hospital_user');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
