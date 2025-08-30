// import { useParams } from 'react-router-dom';
// import { useEffect, useState } from 'react';
// import pollService from '../api/polls';
// import VoteForm from '../components/VoteForm';
// import PollResults from '../components/PollResults';

// const PollDetail = () => {
//   const { id } = useParams();
//   const [poll, setPoll] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchPoll = async () => {
//       try {
//         const response = await pollService.getPoll(id);
//         setPoll(response.data);
//       } catch (error) {
//         console.error('Error fetching poll:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPoll();
//   }, [id]);

//   if (loading) return <div>Loading poll...</div>;
//   if (!poll) return <div>Poll not found</div>;

//   return (
//     <div className="space-y-6">
//       <div className="bg-white p-6 rounded-lg shadow-md">
//         <h2 className="text-2xl font-bold mb-2">{poll.title}</h2>
//         <p className="text-gray-600 mb-4">{poll.description}</p>
//         <span className={`px-3 py-1 rounded-full text-sm ${
//           poll.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
//         }`}>
//           {poll.status}
//         </span>
//       </div>

//       {poll.status === 'ACTIVE' ? (
//         <VoteForm pollId={poll.id} candidates={poll.candidates} />
//       ) : (
//         <PollResults pollId={poll.id} />
//       )}
//     </div>
//   );
// };

// export default PollDetail;
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import pollService from '../api/polls';
import VoteForm from '../components/VoteForm';
import PollResults from '../components/PollResults';

const PollDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPoll = async () => {
      try {
        const response = await pollService.getPoll(id);
        setPoll(response.data);
      } catch (err) {
        setError('Failed to fetch poll details');
      } finally {
        setLoading(false);
      }
    };

    fetchPoll();
  }, [id]);

  if (loading) return <div>Loading poll...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!poll) return <div>Poll not found</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-2">{poll.title}</h2>
        <p className="text-gray-600 mb-4">{poll.description}</p>
        <div className="flex items-center space-x-4">
          <span className={`px-3 py-1 rounded-full text-sm ${
            poll.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {poll.status}
          </span>
          <span className="text-sm text-gray-500">
            {poll.candidates.length} candidates
          </span>
        </div>
      </div>

      {poll.status === 'ACTIVE' ? (
        <>
          <VoteForm pollId={poll.id} candidates={poll.candidates} />
          {user && (
            <PollResults pollId={poll.id} showFullResults={false} />
          )}
        </>
      ) : (
        <PollResults pollId={poll.id} showFullResults={true} />
      )}
    </div>
  );
};

export default PollDetail;