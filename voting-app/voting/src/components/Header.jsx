// components/Header.jsx
import { FiMenu } from 'react-icons/fi';

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="bg-white shadow-sm z-10">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200"
        >
          <FiMenu className="text-gray-600" />
        </button>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
              U
            </div>
          </div>
          <div>
            <p className="font-medium">Admin User</p>
            <p className="text-sm text-gray-500">admin@example.com</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;