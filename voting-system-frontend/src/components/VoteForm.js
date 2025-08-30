// import { useState } from 'react';
// import voteService from '../api/votes';

// const VoteForm = ({ pollId, candidates }) => {
//   const [selectedCandidate, setSelectedCandidate] = useState('');
//   const [message, setMessage] = useState({ text: '', type: '' });

//   const handleVote = async (e) => {
//     e.preventDefault();
//     if (!selectedCandidate) {
//       setMessage({ text: 'Please select a candidate', type: 'error' });
//       return;
//     }

//     try {
//       await voteService.castVote({
//         pollId,
//         candidateId: selectedCandidate
//       });
//       setMessage({ text: 'Vote submitted successfully!', type: 'success' });
//     } catch (error) {
//       setMessage({ text: 'Failed to submit vote', type: 'error' });
//     }
//   };

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-md">
//       <h3 className="text-xl font-semibold mb-4">Cast Your Vote</h3>
//       {message.text && (
//         <div className={`mb-4 p-2 rounded ${
//           message.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
//         }`}>
//           {message.text}
//         </div>
//       )}
//       <form onSubmit={handleVote}>
//         <div className="space-y-4">
//           {candidates.map(candidate => (
//             <div key={candidate.id} className="flex items-center">
//               <input
//                 type="radio"
//                 id={`candidate-${candidate.id}`}
//                 name="candidate"
//                 value={candidate.id}
//                 checked={selectedCandidate === candidate.id}
//                 onChange={() => setSelectedCandidate(candidate.id)}
//                 className="h-4 w-4 text-blue-600 focus:ring-blue-500"
//               />
//               <label htmlFor={`candidate-${candidate.id}`} className="ml-2">
//                 {candidate.name}
//               </label>
//             </div>
//           ))}
//         </div>
//         <button
//           type="submit"
//           className="mt-6 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
//         >
//           Submit Vote
//         </button>
//       </form>
//     </div>
//   );
// };

// export default VoteForm;
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import voteService from '../api/votes';

const VoteForm = ({ pollId, candidates }) => {
  const { user } = useAuth();
  const [selectedCandidate, setSelectedCandidate] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [hasVoted, setHasVoted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUserVote = async () => {
      try {
        const response = await voteService.getUserVoteForPoll(pollId);
        if (response.data) {
          setSelectedCandidate(response.data.candidate.id);
          setHasVoted(true);
        }
      } catch (error) {
        console.error('Error checking user vote:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      checkUserVote();
    } else {
      setIsLoading(false);
    }
  }, [pollId, user]);

  const handleVote = async (e) => {
    e.preventDefault();
    if (!selectedCandidate) {
      setMessage({ text: 'Please select a candidate', type: 'error' });
      return;
    }

    try {
      await voteService.castVote({
        pollId,
        candidateId: selectedCandidate
      });
      setMessage({ text: 'Vote submitted successfully!', type: 'success' });
      setHasVoted(true);
    } catch (error) {
      setMessage({ 
        text: error.response?.data?.message || 'Failed to submit vote', 
        type: 'error' 
      });
    }
  };

  if (isLoading) return <div>Loading vote information...</div>;
  if (!user) return <div className="text-center py-4">Please login to vote</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">
        {hasVoted ? 'Your Vote' : 'Cast Your Vote'}
      </h3>
      
      {message.text && (
        <div className={`mb-4 p-2 rounded ${
          message.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {message.text}
        </div>
      )}
      
      <form onSubmit={handleVote}>
        <div className="space-y-4">
          {candidates.map(candidate => (
            <div key={candidate.id} className="flex items-center">
              <input
                type="radio"
                id={`candidate-${candidate.id}`}
                name="candidate"
                value={candidate.id}
                checked={selectedCandidate === candidate.id}
                onChange={() => setSelectedCandidate(candidate.id)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                disabled={hasVoted}
              />
              <label 
                htmlFor={`candidate-${candidate.id}`} 
                className="ml-2 flex items-center"
              >
                <span>{candidate.name}</span>
                {hasVoted && selectedCandidate === candidate.id && (
                  <span className="ml-2 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                    Your choice
                  </span>
                )}
              </label>
            </div>
          ))}
        </div>
        
        {!hasVoted && (
          <button
            type="submit"
            className="mt-6 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Submit Vote
          </button>
        )}
      </form>
    </div>
  );
};

export default VoteForm;