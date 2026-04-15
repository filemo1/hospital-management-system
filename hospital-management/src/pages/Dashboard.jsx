import { useState, useEffect } from 'react';
import { fetchStats } from '../api';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { PatientIcon, DoctorIcon, CalendarIcon, PaymentIcon, MoneyIcon, ClockIcon, HospitalIcon, MicroscopeIcon, BedIcon, LocationIcon, PhoneIcon, MailIcon, EmergencyIcon } from '../components/Icons';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    </Layout>
  );

  const statCards = [
    { label: 'Total Patients', value: stats?.patients || 0, color: 'from-blue-500 to-blue-600', Icon: PatientIcon },
    { label: 'Total Doctors', value: stats?.doctors || 0, color: 'from-green-500 to-green-600', Icon: DoctorIcon },
    { label: 'Appointments', value: stats?.appointments || 0, color: 'from-purple-500 to-purple-600', Icon: CalendarIcon },
    { label: 'Total Payments', value: stats?.payments || 0, color: 'from-orange-500 to-orange-600', Icon: PaymentIcon },
    { label: 'Revenue', value: `$${(stats?.totalRevenue || 0).toFixed(2)}`, color: 'from-emerald-500 to-emerald-600', Icon: MoneyIcon },
    { label: 'Pending', value: stats?.pendingPayments || 0, color: 'from-red-500 to-red-600', Icon: ClockIcon },
  ];

  const quickActions = [
    { label: 'Add Patient', to: '/patients', color: 'bg-blue-500 hover:bg-blue-600' },
    { label: 'Add Doctor', to: '/doctors', color: 'bg-green-500 hover:bg-green-600' },
    { label: 'New Appointment', to: '/appointments', color: 'bg-purple-500 hover:bg-purple-600' },
    { label: 'Record Payment', to: '/payments', color: 'bg-orange-500 hover:bg-orange-600' },
  ];

  const features = [
    { Icon: EmergencyIcon, title: '24/7 Emergency Care', desc: 'Round-the-clock emergency services' },
    { Icon: MicroscopeIcon, title: 'Modern Diagnostics', desc: 'Advanced lab and imaging services' },
    { Icon: DoctorIcon, title: 'Expert Specialists', desc: 'Board-certified medical professionals' },
    { Icon: BedIcon, title: 'Comfortable Rooms', desc: 'Spacious and modern patient rooms' },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
                  <HospitalIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">MediCare Hospital</h1>
                  <p className="text-gray-500 flex items-center gap-2 text-sm">
                    <LocationIcon className="w-4 h-4" /> <span className="hidden xs:inline">123 Medical Center Drive, Healthcare City, HC 12345</span>
                    <span className="xs:hidden">Healthcare City, HC 12345</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm text-gray-600 sm:ml-auto">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span>Open 24/7</span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <PhoneIcon className="w-4 h-4" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="hidden md:flex items-center gap-2">
                  <MailIcon className="w-4 h-4" />
                  <span>info@medicare.com</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back!</h2>
            <p className="text-gray-500">Here's what's happening at MediCare Hospital today.</p>
          </div>

          <section className="mb-10">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.to}
                  className={`${action.color} text-white rounded-xl p-4 flex flex-col items-center gap-2 transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-1`}
                >
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="font-medium">{action.label}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {statCards.map((stat) => (
                <div key={stat.label} className={`bg-gradient-to-br ${stat.color} rounded-xl p-5 text-white shadow-lg`}>
                  <div className="flex items-center justify-between mb-2">
                    <stat.Icon className="w-6 h-6" />
                  </div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm opacity-80 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Our Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Hospital Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ClockIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Working Hours</h4>
                  <p className="text-sm text-gray-500">Emergency: 24/7</p>
                  <p className="text-sm text-gray-500">Outpatient: Mon-Sat, 8AM-6PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CalendarIcon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Appointments</h4>
                  <p className="text-sm text-gray-500">Walk-ins welcome</p>
                  <p className="text-sm text-gray-500">Online booking available</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <EmergencyIcon className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Emergency</h4>
                  <p className="text-sm text-gray-500">Ambulance: (555) 911</p>
                  <p className="text-sm text-gray-500">ER Direct: (555) 123-4568</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
