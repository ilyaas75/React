// pages/Dashboard.jsx
const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard 
          title="No. of Positions" 
          value="1" 
          info="More info 😊" 
          bgColor="bg-blue-100"
        />
        <DashboardCard 
          title="Total Voters" 
          value="0" 
          info="More info 😊" 
          bgColor="bg-green-100"
        />
        <DashboardCard 
          title="No. of Candidates" 
          value="0" 
          info="More info 😊" 
          bgColor="bg-purple-100"
        />
        <DashboardCard 
          title="Voters Voted" 
          value="0" 
          info="More info 😊" 
          bgColor="bg-yellow-100"
        />
      </div>
      
      {/* Additional dashboard content can go here */}
    </div>
  );
};

const DashboardCard = ({ title, value, info, bgColor }) => {
  return (
    <div className={`p-6 rounded-lg shadow ${bgColor}`}>
      <h3 className="text-lg font-medium text-gray-700">{title}</h3>
      <p className="text-3xl font-bold my-2">{value}</p>
      <p className="text-sm text-gray-500">{info}</p>
    </div>
  );
};

export default Dashboard;