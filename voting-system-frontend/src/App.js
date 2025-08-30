
// function App() {
//   return (
//     <div className="App">

//     </div>
//   );
// }

// export default App;
// src/App.js
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/ProtectedRoute';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Polls from './pages/Polls';
// import PollDetail from './pages/PollDetail';
// import Candidates from './pages/Candidates';
// import AdminDashboard from './pages/AdminDashboard';
// import UserProfile from './pages/UserProfile';

// function App() {
//   return (
//     <Router>
//       <AuthProvider>
//         <div className="min-h-screen bg-gray-100">
//           <Navbar />
//           <div className="container mx-auto px-4 py-8">
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
              
//               <Route path="/polls" element={<Polls />} />
//               <Route path="/polls/:id" element={<PollDetail />} />
              
//               <Route path="/candidates" element={<Candidates />} />
              
//               <Route path="/profile" element={
//                 <ProtectedRoute>
//                   <UserProfile />
//                 </ProtectedRoute>
//               } />
              
//               <Route path="/admin" element={
//                 <ProtectedRoute roles={['ADMIN']}>
//                   <AdminDashboard />
//                 </ProtectedRoute>
//               } />
//             </Routes>
//           </div>
//         </div>
//       </AuthProvider>
//     </Router>
//   );
// }

// export default App;
// import { BrowserRouter as Router, Routes, Route, redirect } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import ProtectedRoute from './components/ProtectedRoute';
// import DashboardLayout from './layouts/DashboardLayout';
// import Home from './pages/Home';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Polls from './pages/Polls';
// import PollDetail from './pages/PollDetail';
// import Candidates from './pages/Candidates';
// import AdminDashboard from './pages/AdminDashboard';
// import UserProfile from './pages/UserProfile';

// function App() {
//   //const { user}= useAuth()
//   //!user && redirect
  
//   return (
//     <Router>
//       <AuthProvider>
//         <Routes>
//           <Route path="/login" element={  <Login />} />
//           <Route path="/register" element={<Register />} />
          
//           <Route element={<DashboardLayout />}>
//             <Route path="/" element={<Home />} />
//             <Route path="/polls" element={<Polls />} />
//             <Route path="/polls/:id" element={<PollDetail />} />
//             <Route path="/candidates" element={<Candidates />} />
            
//             <Route path="/profile" element={
//               <ProtectedRoute roles={['ROLE_ADMIN']}>
                
//                 <UserProfile />
//               </ProtectedRoute>
//             } />
            
//             <Route path="/admin" element={
//               <ProtectedRoute roles={['ROLE_ADMIN']}>

//                 <AdminDashboard />
//               </ProtectedRoute>
//             } />
//           </Route>
//         </Routes>
//       </AuthProvider>
//     </Router>
//   );
// }

// export default App;
//copy ugu dambeye
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Polls from './pages/Polls';
import PollDetail from './pages/PollDetail';
import Candidates from './pages/Candidates';
import AdminDashboard from './pages/AdminDashboard';
import UserProfile from './pages/UserProfile';

// Create a ProtectedLayout component that handles the redirect
const ProtectedLayout = () => {
  const { user } = useAuth();
  const storedUser = localStorage.getItem('user');

  // If no user is authenticated, redirect to login
  if (!user && !storedUser) {
    return <Navigate to="/login" replace />;
  }

  return <DashboardLayout />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected routes */}
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/polls" element={<Polls />} />
            <Route path="/polls/:id" element={<PollDetail />} />
            <Route path="/candidates" element={<Candidates />} />
            
            {/* Role-protected routes */}
            <Route path="/profile" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
            
                <UserProfile />
              </ProtectedRoute>
            } />
            
            <Route path="/admin" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Route>

          {/* Optional: Redirect any unknown paths */}
          {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
