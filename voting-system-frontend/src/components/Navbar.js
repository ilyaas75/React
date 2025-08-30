// import { Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout } = useAuth();

//   return (
//     <nav className="bg-blue-600 text-white shadow-lg">
//       <div className="container mx-auto px-4 py-3">
//         <div className="flex justify-between items-center">
//           <Link to="/" className="text-2xl font-bold">Voting System</Link>
          
//           <div className="flex space-x-4">
//             {user ? (
//               <>
//                 <Link to="/polls" className="hover:bg-blue-700 px-3 py-2 rounded">Polls</Link>
//                 {user.role === 'ADMIN' && (
//                   <Link to="/admin" className="hover:bg-blue-700 px-3 py-2 rounded">Admin</Link>
//                 )}
//                 <Link to="/profile" className="hover:bg-blue-700 px-3 py-2 rounded">Profile</Link>
//                 <button 
//                   onClick={logout}
//                   className="hover:bg-blue-700 px-3 py-2 rounded"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link to="/login" className="hover:bg-blue-700 px-3 py-2 rounded">Login</Link>
//                 <Link to="/register" className="hover:bg-blue-700 px-3 py-2 rounded">Register</Link>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">Voting System</Link>
          
          <div className="flex space-x-4">
            {user ? (
              <>
                <Link to="/profile" className="hover:bg-blue-700 px-3 py-2 rounded">Profile</Link>
                <button 
                  onClick={logout}
                  className="hover:bg-blue-700 px-3 py-2 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:bg-blue-700 px-3 py-2 rounded">Login</Link>
                <Link to="/register" className="hover:bg-blue-700 px-3 py-2 rounded">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;