// import { useState, useEffect } from 'react';
// import { Tab } from '@headlessui/react';
// import AdminUsers from '../components/admin/AdminUsers';
// import AdminPolls from '../components/admin/AdminPolls';
// import AdminCandidates from '../components/admin/AdminCandidates';

// const AdminDashboard = () => {
//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      
//       <Tab.Group>
//         <Tab.List className="flex space-x-1 rounded-xl bg-blue-900/20 p-1">
//           {['Users', 'Polls', 'Candidates'].map((category) => (
//             <Tab
//               key={category}
//               className={({ selected }) =>
//                 `w-full rounded-lg py-2.5 text-sm font-medium leading-5 text-blue-700
//                  ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2
//                  ${selected
//                   ? 'bg-white shadow'
//                   : 'text-blue-100 hover:bg-white/[0.12] hover:text-white'
//                 }`
//               }
//             >
//               {category}
//             </Tab>
//           ))}
//         </Tab.List>
//         <Tab.Panels className="mt-2">
//           <Tab.Panel>
//             <AdminUsers />
//           </Tab.Panel>
//           <Tab.Panel>
//             <AdminPolls />
//           </Tab.Panel>
//           <Tab.Panel>
//             <AdminCandidates />
//           </Tab.Panel>
//         </Tab.Panels>
//       </Tab.Group>
//     </div>
//   );
// };

// export default AdminDashboard;
import { useState } from 'react';
import { Tab } from '@headlessui/react';
import AdminUsers from '../components/admin/AdminUsers';
import AdminPolls from '../components/admin/AdminPolls';
import AdminCandidates from '../components/admin/AdminCandidates';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 ${activeTab === 'users' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`py-2 px-4 ${activeTab === 'polls' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('polls')}
        >
          Polls
        </button>
        <button
          className={`py-2 px-4 ${activeTab === 'candidates' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('candidates')}
        >
          Candidates
        </button>
      </div>

      {activeTab === 'users' && <AdminUsers />}
      {activeTab === 'polls' && <AdminPolls />}
      {activeTab === 'candidates' && <AdminCandidates />}
    </div>
  );
};

export default AdminDashboard;