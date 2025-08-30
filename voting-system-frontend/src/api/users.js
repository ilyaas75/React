import axios from 'axios';

const API_URL = 'http://localhost:8080/api/users';

const getAllUsers = () => {
  return axios.get(API_URL);
};

const getUserById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

const updateUser = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

const deleteUser = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

const updateUserRole = (userId, role) => {
  return axios.put(`${API_URL}/${userId}/role`, null, { params: { role } });
};

export default {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  updateUserRole
};