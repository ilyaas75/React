// import axios from 'axios';

// const API_URL = 'http://localhost:8080/api/auth';

// const register = (name, email, password, role) => {
//   return axios.post(`${API_URL}/register`, {
//     name,
//     email,
//     password,
//     role
//   });
// };

// const login = (email, password) => {
//   return axios.post(`${API_URL}/login`, {
//     email,
//     password
//   }).then(response => {
//     if (response.data.token) {
//       localStorage.setItem('user', JSON.stringify(response.data));
//     }
//     return response.data;
//   });
// };

// const logout = () => {
//   localStorage.removeItem('user');
// };

// const getCurrentUser = () => {
//   return JSON.parse(localStorage.getItem('user'));
// };

// export default {
//   register,
//   login,
//   logout,
//   getCurrentUser
// };
// import axios from 'axios';

// const API_URL = 'http://localhost:8080/api/auth';

// const register = (name, email, password, role) => {
//   return axios.post(`${API_URL}/register`, {
//     name,
//     email,
//     password,
//     role
//   });
// };

// const login = (email, password) => {
//   return axios.post(`${API_URL}/login`, {
//     email,
//     password
//   }).then(response => {
//     if (response.data.token) {
//       localStorage.setItem('user', JSON.stringify(response.data));
      
//     }
//     return response.data;
//   });
// };

// const logout = () => {
//   localStorage.removeItem('user');
// };

// const getCurrentUser = () => {
//   return JSON.parse(localStorage.getItem('user'));
// };

// export default {
//   register,
//   login,
//   logout,
//   getCurrentUser
// };
// src/api/auth.js
//copy ugu dambeye
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/auth';

const authService = {
  login: async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    
    if (response.data.accessToken) {
      localStorage.setItem('token', response.data.accessToken);
      localStorage.setItem('email', response.data.email);
         localStorage.setItem('role', response.data.role);
            localStorage.setItem('name', response.data.name);
      // localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
    localStorage.removeItem('role');
  },

  getCurrentUser: () => {
    try {
      const user = localStorage.getItem('email');
      return user ;
      // ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  },

  getToken: () => {
    return localStorage.getItem('token');
  }
};

export default authService;