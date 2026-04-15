import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Logout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      try {
        await fetch('http://localhost:3001/api/users/logout', { credentials: 'include' });
      } catch (error) {
        console.error('Logout error');
      }
      logout();
    };
    
    performLogout();
    
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [logout, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-blue-950">
      <div className="bg-white rounded-2xl shadow-2xl p-10 text-center max-w-md w-full mx-4">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-5xl">✓</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Logged Out Successfully</h1>
        <p className="text-gray-500 mb-6">
          You have been securely logged out of MediCare Hospital Management System.
        </p>
        <div className="flex items-center justify-center gap-2 text-gray-400">
          <span className="animate-spin">⟳</span>
          <span>Redirecting to login...</span>
        </div>
        <div className="mt-6 w-full bg-gray-200 rounded-full h-1">
          <div className="bg-blue-600 h-1 rounded-full animate-pulse" style={{ width: '100%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Logout;
