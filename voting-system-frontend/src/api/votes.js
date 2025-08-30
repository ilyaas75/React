// import axios from 'axios';

// const API_URL = 'http://localhost:8080/api/votes';

// const createVote = (data) => {
//   return axios.post(API_URL, data);
// };

// const getVote = (id) => {
//   return axios.get(`${API_URL}/${id}`);
// };

// const getVotesByPollId = (pollId) => {
//   return axios.get(`${API_URL}/poll/${pollId}`);
// };

// const deleteVote = (id) => {
//   return axios.delete(`${API_URL}/${id}`);
// };

// export default {
//   createVote,
//   getVote,
//   getVotesByPollId,
//   deleteVote
// };
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/votes';

const castVote = (data) => {
  return axios.post(API_URL, data);
};

const getVote = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

const getVotesByPollId = (pollId) => {
  return axios.get(`${API_URL}/poll/${pollId}`);
};

const deleteVote = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

const getUserVoteForPoll = (pollId) => {
  return axios.get(`${API_URL}/user-poll/${pollId}`);
};

export default {
  castVote,
  getVote,
  getVotesByPollId,
  deleteVote,
  getUserVoteForPoll
};