// import { Outlet } from 'react-router-dom';
// import Sidebar from '../components/Sidebar';
// import Navbar from '../components/Navbar';

// const DashboardLayout = () => {
//   return (
//     <div className="h-screen flex overflow-hidden bg-gray-100">
//       <Sidebar />
//       <div className="flex-1 overflow-auto focus:outline-none">
//         <Navbar />
//         <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//             <Outlet />
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;
// import { Outlet } from 'react-router-dom';
// import Sidebar from '../components/Sidebar';
// import Navbar from '../components/Navbar';

// const DashboardLayout = () => {
//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar - hidden on mobile, shown on desktop */}
//       <div className="hidden md:flex md:flex-shrink-0">
//         <Sidebar />
//       </div>
      
//       {/* Main content area */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Navbar */}
//         <Navbar />
        
//         {/* Main content */}
//         <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
//           <div className="container mx-auto px-4 py-6">
//             <Outlet />
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;
//update DashbroadLayout
// import { Outlet } from 'react-router-dom';
// import Sidebar from '../components/Sidebar';
// import Navbar from '../components/Navbar';

// const DashboardLayout = () => {
//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar - fixed width and position */}
//       <div className="w-64 fixed h-full bg-gray-800">
//         <Sidebar />
//       </div>
      
//       {/* Main content area with offset for sidebar */}
//       <div className="flex-1 flex flex-col ml-64">
//         {/* Navbar */}
//         <Navbar />
        
//         {/* Main content */}
//         <main className="flex-1 overflow-auto p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;