// import { useEffect, useState } from 'react';
// import pollService from '../api/polls';

// const PollResults = ({ pollId }) => {
//   const [results, setResults] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchResults = async () => {
//       try {
//         const response = await pollService.getPollResults(pollId);
//         setResults(response.data);
//       } catch (error) {
//         console.error('Error fetching results:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchResults();
//   }, [pollId]);

//   if (loading) return <div>Loading results...</div>;
//   if (!results) return <div>No results available</div>;

//   // Find the maximum votes to calculate percentage
//   const maxVotes = Math.max(...results.candidates.map(c => c.voteCount), 1);

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-md">
//       <h3 className="text-xl font-semibold mb-4">Poll Results</h3>
//       <div className="space-y-4">
//         {results.candidates.map(candidate => {
//           const percentage = (candidate.voteCount / maxVotes) * 100;
//           return (
//             <div key={candidate.id}>
//               <div className="flex justify-between mb-1">
//                 <span>{candidate.name}</span>
//                 <span>{candidate.voteCount} votes</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-4">
//                 <div
//                   className="bg-blue-600 h-4 rounded-full"
//                   style={{ width: `${percentage}%` }}
//                 ></div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default PollResults;
import { useEffect, useState } from 'react';
import pollService from '../api/polls';

const PollResults = ({ pollId, showFullResults }) => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await pollService.getPollResults(pollId);
        setResults(response.data);
      } catch (error) {
        console.error('Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [pollId]);

  if (loading) return <div>Loading results...</div>;
  if (!results) return <div>No results available</div>;

  const totalVotes = results.candidates.reduce((sum, candidate) => sum + candidate.voteCount, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">
        {showFullResults ? 'Final Results' : 'Current Results'}
      </h3>
      {totalVotes > 0 && (
        <p className="text-gray-600 mb-4">Total votes: {totalVotes}</p>
      )}
      <div className="space-y-4">
        {results.candidates.map(candidate => {
          const percentage = totalVotes > 0 
            ? Math.round((candidate.voteCount / totalVotes) * 100) 
            : 0;
            
          return (
            <div key={candidate.id}>
              <div className="flex justify-between mb-1">
                <span>{candidate.name}</span>
                <span>
                  {candidate.voteCount} votes ({percentage}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PollResults;