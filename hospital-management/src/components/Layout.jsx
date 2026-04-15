import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DashboardIcon, PatientIcon, DoctorIcon, CalendarIcon, PaymentIcon, HospitalIcon, LocationIcon, PhoneIcon, MailIcon } from './Icons';

const navItems = [
  { to: '/', label: 'Dashboard', Icon: DashboardIcon },
  { to: '/patients', label: 'Patients', Icon: PatientIcon },
  { to: '/doctors', label: 'Doctors', Icon: DoctorIcon },
  { to: '/appointments', label: 'Appointments', Icon: CalendarIcon },
  { to: '/payments', label: 'Payments', Icon: PaymentIcon },
];

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    navigate('/logout');
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-blue-900 to-blue-950 text-white flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5 border-b border-blue-700/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <HospitalIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-lg font-bold">MediCare</h1>
              <p className="text-xs text-blue-300 hidden sm:block">Hospital Management</p>
            </div>
          </div>
          <button onClick={closeSidebar} className="lg:hidden p-2 hover:bg-white/10 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="px-4 pt-4">
          <p className="text-xs uppercase tracking-wider text-blue-400 mb-2 font-semibold">Main Menu</p>
        </div>
        
        <nav className="flex-1 px-3 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mb-1 ${
                  isActive 
                    ? 'bg-white text-blue-900 shadow-lg font-semibold' 
                    : 'hover:bg-white/10'
                }`
              }
            >
              <item.Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-blue-700/50">
          <p className="text-xs uppercase tracking-wider text-blue-400 mb-2 font-semibold">Contact Us</p>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex items-center gap-2">
              <LocationIcon className="w-4 h-4" />
              <span className="text-blue-200">123 Medical Center Dr</span>
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-4 h-4" />
              <span className="text-blue-200">(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <MailIcon className="w-4 h-4" />
              <span className="text-blue-200">info@medicare.com</span>
            </div>
          </div>
          
          <div className="border-t border-blue-700/50 pt-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <PatientIcon className="w-5 h-5 text-white" />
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
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={closeSidebar} />
      )}

      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-30 lg:hidden bg-blue-900 text-white p-2 rounded-lg shadow-lg"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <main className="flex-1 lg:ml-72 overflow-auto">
        <div className="p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
