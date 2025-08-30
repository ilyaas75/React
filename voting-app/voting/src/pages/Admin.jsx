// pages/Admin.jsx
const Admin = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Panel</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AdminSection title="REPORTS" items={['Dashboard', 'Votes']} />
        <AdminSection title="MANAGE" items={['Voters', 'Positions', 'Candidates']} />
        <AdminSection title="SETTINGS" items={['Ballot Position', 'Election Title']} />
      </div>
    </div>
  );
};

const AdminSection = ({ title, items }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4 text-gray-700">{title}</h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item}>
            <button className="w-full text-left p-2 hover:bg-gray-100 rounded">
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Admin;