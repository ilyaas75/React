import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import candidateService from '../api/candidates';

const Candidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const response = await candidateService.getAllCandidates();
        setCandidates(response.data);
      } catch (error) {
        console.error('Error fetching candidates:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []);

  if (loading) return <div>Loading candidates...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Candidates</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {candidates.map(candidate => (
          <div key={candidate.id} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">{candidate.name}</h2>
            <p className="text-gray-600 mb-4">Poll: {candidate.poll.title}</p>
            <Link 
              to={`/polls/${candidate.poll.id}`}
              className="text-blue-600 hover:text-blue-800"
            >
              View Poll
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Candidates;