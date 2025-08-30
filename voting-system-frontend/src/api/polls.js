import axios from 'axios';

const API_URL = 'http://localhost:8080/api/polls';

const createPoll = (title, description) => {
  return axios.post(API_URL, { title, description });
};

const getAllPolls = () => {
  return axios.get(API_URL);
};

const getPoll = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

const updatePoll = (id, title, description) => {
  return axios.put(`${API_URL}/${id}`, { title, description });
};

const deletePoll = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

const getPollResults = (id) => {
  return axios.get(`${API_URL}/${id}/results`);
};

export default {
  createPoll,
  getAllPolls,
  getPoll,
  updatePoll,
  deletePoll,
  getPollResults
};