import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/patients', label: 'Patients', icon: '👤' },
  { to: '/doctors', label: 'Doctors', icon: '👨‍⚕️' },
  { to: '/appointments', label: 'Appointments', icon: '📅' },
  { to: '/payments', label: 'Payments', icon: '💳' },
];

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-72 bg-gradient-to-b from-blue-900 to-blue-950 text-white flex flex-col">
        <div className="p-5 border-b border-blue-700/50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🏥</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">MediCare</h1>
              <p className="text-xs text-blue-300">Hospital Management</p>
            </div>
          </div>
        </div>
        
        <div className="px-4 pt-4">
          <p className="text-xs uppercase tracking-wider text-blue-400 mb-2 font-semibold">Main Menu</p>
        </div>
        
        <nav className="flex-1 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mb-1 ${
                  isActive 
                    ? 'bg-white text-blue-900 shadow-lg font-semibold' 
                    : 'hover:bg-white/10'
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-blue-700/50">
          <p className="text-xs uppercase tracking-wider text-blue-400 mb-2 font-semibold">Contact Us</p>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex items-center gap-2">
              <span>📍</span>
              <span className="text-blue-200">123 Medical Center Dr</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📞</span>
              <span className="text-blue-200">(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✉️</span>
              <span className="text-blue-200">info@medicare.com</span>
            </div>
          </div>
          
          <div className="border-t border-blue-700/50 pt-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-blue-300 truncate">{user?.email || ''}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 py-2.5 rounded-lg transition-colors text-sm font-medium"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;
