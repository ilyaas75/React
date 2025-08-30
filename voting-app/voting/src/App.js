import { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const showAuthLayout = !['/login', '/register'].includes(location.pathname);

  return (
    <div className="flex h-screen bg-gray-100">
      <Toaster position="top-right" />
      
      {showAuthLayout && (
        <Sidebar 
          sidebarOpen={sidebarOpen} 
          isAuthenticated={isAuthenticated}
          setIsAuthenticated={setIsAuthenticated}
        />
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {showAuthLayout && (
          <Header 
            sidebarOpen={sidebarOpen} 
            setSidebarOpen={setSidebarOpen} 
          />
        )}
        
        <main className={`flex-1 overflow-y-auto ${showAuthLayout ? 'p-4' : ''} bg-gray-50`}>
          <Routes>
            <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="/register" element={<Register />} />
            
            <Route 
              path="/dashboard" 
              element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/admin" 
              element={isAuthenticated ? <Admin /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/" 
              element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;