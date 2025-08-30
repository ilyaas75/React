import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  HomeIcon,
  BriefcaseIcon,
  UsersIcon,
  ChartBarIcon,
  CogIcon,
  LogoutIcon
} from '@heroicons/react/outline';
import AdminUsers from './AdminUsers';
import AdminPolls from './AdminPolls';
import AdminCandidates from './AdminCandidates';
import UserProfile from './UserProfile';

const VocationDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'users':
        return <AdminUsers />;
      case 'polls':
        return <AdminPolls />;
      case 'candidates':
        return <AdminCandidates />;
      case 'profile':
        return <UserProfile />;
      default:
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="font-semibold mb-2">Active Vocations</h3>
                <p className="text-3xl font-bold">12</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="font-semibold mb-2">Total Candidates</h3>
                <p className="text-3xl font-bold">48</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="font-semibold mb-2">Participation Rate</h3>
                <p className="text-3xl font-bold">82%</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-800 text-white">
        <div className="p-4 border-b border-blue-700">
          <h1 className="text-xl font-bold">Vocation Dashboard</h1>
        </div>
        <nav className="p-4 space-y-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center w-full p-3 rounded-lg ${activeTab === 'dashboard' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
          >
            <HomeIcon className="h-5 w-5 mr-3" />
            Dashboard
          </button>
          
          {user?.role === 'ROLE_ADMIN' && (
            <>
              <button
                onClick={() => setActiveTab('users')}
                className={`flex items-center w-full p-3 rounded-lg ${activeTab === 'users' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                <UsersIcon className="h-5 w-5 mr-3" />
                Users
              </button>
              <button
                onClick={() => setActiveTab('polls')}
                className={`flex items-center w-full p-3 rounded-lg ${activeTab === 'polls' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                <BriefcaseIcon className="h-5 w-5 mr-3" />
                Vocations
              </button>
              <button
                onClick={() => setActiveTab('candidates')}
                className={`flex items-center w-full p-3 rounded-lg ${activeTab === 'candidates' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                <UsersIcon className="h-5 w-5 mr-3" />
                Candidates
              </button>
            </>
          )}
          
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center w-full p-3 rounded-lg ${activeTab === 'profile' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
          >
            <CogIcon className="h-5 w-5 mr-3" />
            Profile
          </button>
          
          <button
            onClick={logout}
            className="flex items-center w-full p-3 rounded-lg hover:bg-blue-700"
          >
            <LogoutIcon className="h-5 w-5 mr-3" />
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-xl font-semibold text-gray-800 capitalize">
              {activeTab.replace('-', ' ')}
            </h2>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-medium">{user?.name}</p>
                <p className="text-sm text-gray-500">{user?.role}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Main Panel */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default VocationDashboard;