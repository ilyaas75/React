// import { useAuth } from '../context/AuthContext';


// const Home = () => {
//   const { user } = useAuth();

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6">Welcome to Voting System</h1>
//       {user ? (
//         <p className="text-lg">Hello, {user.name}! You can now participate in polls.</p>
//       ) : (
//         <p className="text-lg">Please login or register to participate in polls.</p>
//       )}
     
//     </div>
//   );
// };

// export default Home;
// import { useAuth } from '../context/AuthContext';
// import DashboardCard from '../components/DashboardCard';

// import { 
//   ClipboardListIcon,
//   UserGroupIcon,
//   CheckCircleIcon,
//   ChartBarIcon
// } from '@heroicons/react/outline';
// import polls from '../api/polls';

// const Home = () => {
//   // const { user } = useAuth();

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      
//       {user ? (
//         <>
//           <div className="grid gap-5 mb-8 md:grid-cols-2 lg:grid-cols-4">
//             <DashboardCard 
//               title="Active Polls" 
//               value="5" 
//               icon={ClipboardListIcon} 
//               color="blue" 
//             />
//             <DashboardCard 
//               title="Total Candidates" 
//               value="12" 
//               icon={UserGroupIcon} 
//               color="green" 
//             />
//             <DashboardCard 
//               title="Your Votes" 
//               value="3" 
//               icon={CheckCircleIcon} 
//               color="yellow" 
//             />
//             <DashboardCard 
//               title="Participation Rate" 
//               value="75%" 
//               icon={ChartBarIcon} 
//               color="purple" 
//             />
//           </div>
          
//           <div className="bg-white shadow rounded-lg p-6">
//             <h2 className="text-lg font-medium mb-4">Recent Activity</h2>
//             {/* Add recent activity content here */}
//           </div>
//         </>
//       ) : (
//         <p className="text-lg">Please login or register to participate in polls.</p>
//       )}
//     </div>
//   );
// };

// export default Home;
import { useAuth } from '../context/AuthContext';
import DashboardCard from '../components/DashboardCard';
import { 
  ClipboardListIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ChartBarIcon
} from '@heroicons/react/outline';

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      
      {user ? (
        <>
          <div className="grid gap-5 mb-8 md:grid-cols-2 lg:grid-cols-4">
            <DashboardCard 
              title="Active Polls" 
              value="5" 
              icon={ClipboardListIcon} 
              color="blue" 
            />
            <DashboardCard 
              title="Total Candidates" 
              value="12" 
              icon={UserGroupIcon} 
              color="green" 
            />
            <DashboardCard 
              title="Your Votes" 
              value="3" 
              icon={CheckCircleIcon} 
              color="yellow" 
            />
            <DashboardCard 
              title="Participation Rate" 
              value="75%" 
              icon={ChartBarIcon} 
              color="purple" 
            />
          </div>
          
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium mb-4">Recent Activity</h2>
            {/* Add recent activity content here */}
          </div>
        </>
      ) : (
        <p className="text-lg">Please login or register to participate in polls.</p>
      )}
    </div>
  );
};

export default Home;
