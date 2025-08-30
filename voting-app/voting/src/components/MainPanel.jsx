// components/MainPanel.jsx
import Dashboard from '../pages/Dashboard';
import Admin from '../pages/Admin';
import Polls from '../pages/Polls';
import Vote from '../pages/Vote';
import Candidates from '../pages/Candidates';
import PollList from '../pages/PollList';
import VoteResult from '../pages/VoteResult';
import Profile from '../pages/Profile';

const MainPanel = ({ activePanel }) => {
  const renderPanel = () => {
    switch (activePanel) {
      case 'dashboard':
        return <Dashboard />;
      case 'admin':
        return <Admin />;
      case 'polls':
        return <Polls />;
      case 'vote':
        return <Vote />;
      case 'candidates':
        return <Candidates />;
      case 'pollList':
        return <PollList />;
      case 'voteResult':
        return <VoteResult />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-4 bg-gray-50">
      {renderPanel()}
    </main>
  );
};

export default MainPanel;