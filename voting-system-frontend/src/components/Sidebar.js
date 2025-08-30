// import { NavLink } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import {
//   HomeIcon,
//   UserGroupIcon,
//   ClipboardListIcon,
//   UserIcon,
//   CogIcon,
//   LogoutIcon
// } from '@heroicons/react/outline';

// const Sidebar = () => {
//   const { user, logout } = useAuth();

//   const navItems = [
//     { name: 'Dashboard', icon: HomeIcon, path: '/', roles: ['ROLE_USER', 'ROLE_ADMIN'] },
//     { name: 'Polls', icon: ClipboardListIcon, path: '/polls', roles: ['ROLE_USER', 'ROLE_ADMIN'] },
//     { name: 'Candidates', icon: UserGroupIcon, path: '/candidates', roles: ['ROLE_USER', 'ROLE_ADMIN'] },
//     { name: 'Profile', icon: UserIcon, path: '/profile', roles: ['ROLE_USER', 'ROLE_ADMIN'] },
//     { name: 'Admin', icon: CogIcon, path: '/admin', roles: ['ROLE_ADMIN'] },
//   ];

//   return (
//     <div className="hidden md:flex md:flex-shrink-0">
//       <div className="flex flex-col w-64 h-screen bg-gray-800">
//         <div className="flex items-center justify-center h-16 bg-gray-900">
//           <span className="text-white font-bold text-xl">Voting System</span>
//         </div>
//         <div className="flex flex-col flex-grow overflow-y-auto">
//           <nav className="flex-1 px-2 py-4 space-y-1">
//             {navItems.map((item) => {
//               if (!item.roles.includes(user?.role)) return null;
//               return (
//                 <NavLink
//                   key={item.name}
//                   to={item.path}
//                   className={({ isActive }) => `
//                     ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}
//                     group flex items-center px-2 py-2 text-sm font-medium rounded-md
//                   `}
//                 >
//                   <item.icon className="mr-3 h-5 w-5" />
//                   {item.name}
//                 </NavLink>
//               );
//             })}
//           </nav>
//         </div>
//         <div className="p-4 border-t border-gray-700">
//           <button
//             onClick={logout}
//             className="w-full flex items-center justify-center px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 rounded-md"
//           >
//             <LogoutIcon className="mr-3 h-5 w-5" />
//             Logout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;
//update sidebar 
// import { NavLink } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// import {
//   HomeIcon,
//   UserGroupIcon,
//   ClipboardListIcon,
//   UserIcon,
//   CogIcon,
//   LogoutIcon
// } from '@heroicons/react/outline';


// const Sidebar = () => {
//   const { user, logout } = useAuth();

//   const navItems = [
//     { name: 'Dashboard', icon: HomeIcon, path: '/', roles: ['ROLE_USER', 'ROLE_ADMIN'] },
//     { name: 'Polls', icon: ClipboardListIcon, path: '/polls', roles: ['ROLE_USER', 'ROLE_ADMIN'] },
//     { name: 'Candidates', icon: UserGroupIcon, path: '/candidates', roles: ['ROLE_USER', 'ROLE_ADMIN'] },
//     { name: 'Profile', icon: UserIcon, path: '/profile', roles: ['ROLE_USER', 'ROLE_ADMIN'] },
//     { name: 'Admin', icon: CogIcon, path: '/admin', roles: ['ROLE_ADMIN'] },
//   ];

//   return (
//     <div className="h-full flex flex-col">
//       <div className="flex items-center justify-center h-16 bg-gray-900">
//         <span className="text-white font-bold text-xl">Voting System</span>
//       </div>
//       <div className="flex-1 overflow-y-auto">
//         <nav className="px-2 py-4 space-y-1">
//           {navItems.map((item) => {
//             if (!item.roles.includes(user?.role)) return null;
//             return (
//               <NavLink
//                 key={item.name}
//                 to={item.path}
//                 className={({ isActive }) => `
//                   ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}
//                   group flex items-center px-2 py-2 text-sm font-medium rounded-md
//                 `}
//               >
//                 <item.icon className="mr-3 h-5 w-5" />
//                 {item.name}
//               </NavLink>
              
//             );
//           })}
//         </nav>
      
//       </div>
//       <div className="p-4 border-t border-gray-700">
//         <button
//           onClick={logout}
//           className="w-full flex items-center justify-center px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 rounded-md"
//         >
//           <LogoutIcon className="mr-3 h-5 w-5" />
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;