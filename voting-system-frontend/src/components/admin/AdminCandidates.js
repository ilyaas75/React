import { useState, useEffect } from 'react';
import candidateService from '../../api/candidates';

const AdminCandidates = () => {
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

  const handleDeleteCandidate = async (candidateId) => {
    try {
      await candidateService.deleteCandidate(candidateId);
      setCandidates(candidates.filter(candidate => candidate.id !== candidateId));
    } catch (error) {
      console.error('Error deleting candidate:', error);
    }
  };

  if (loading) return <div>Loading candidates...</div>;

  return (
    <div className="mt-6">
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Poll</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map(candidate => (
              <tr key={candidate.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">{candidate.id}</td>
                <td className="py-3 px-4">{candidate.name}</td>
                <td className="py-3 px-4">{candidate.poll.title}</td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => handleDeleteCandidate(candidate.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCandidates;