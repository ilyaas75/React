// components/Sidebar.jsx
const Sidebar = ({ sidebarOpen, isAuthenticated, setIsAuthenticated }) => {
  // ... existing code
  
  const handleLogout = () => {
    // Add your logout logic here
    setIsAuthenticated(false);
    // Remove tokens from storage, etc.
  };

  return (
    <div className={`bg-blue-800 text-white ${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 ease-in-out`}>
      {/* ... existing code */}
      <nav className="mt-6">
        <ul>
          {/* ... other menu items */}
          <li className="px-4 py-2">
            <button
              onClick={handleLogout}
              className="flex items-center w-full p-2 rounded-lg transition-colors duration-200 hover:bg-blue-600"
            >
              <span className="text-xl mr-3">🚪</span>
              {sidebarOpen && <span>Logout</span>}
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};
// Make sure this line exists:
export default Sidebar;