import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import pollService from '../api/polls';

const Polls = () => {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const response = await pollService.getAllPolls();
        setPolls(response.data);
      } catch (err) {
        setError('Failed to fetch polls');
      } finally {
        setLoading(false);
      }
    };

    fetchPolls();
  }, []);

  if (loading) return <div>Loading polls...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Polls</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {polls.map(poll => (
          <div key={poll.id} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">{poll.title}</h2>
            <p className="text-gray-600 mb-4">{poll.description}</p>
            <div className="flex justify-between items-center">
              <span className={`px-2 py-1 rounded-full text-xs ${
                poll.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {poll.status}
              </span>
              <Link 
                to={`/polls/${poll.id}`}
                className="text-blue-600 hover:text-blue-800"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Polls;