import axios from 'axios';

const API_URL = 'http://localhost:8080/api/candidates';

const getAllCandidates = () => {
  return axios.get(API_URL);
};

const getCandidate = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

const getCandidatesByPollId = (pollId) => {
  return axios.get(`${API_URL}/poll/${pollId}`);
};

const createCandidate = (data) => {
  return axios.post(API_URL, data);
};

const updateCandidate = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

const deleteCandidate = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

export default {
  getAllCandidates,
  getCandidate,
  getCandidatesByPollId,
  createCandidate,
  updateCandidate,
  deleteCandidate
};