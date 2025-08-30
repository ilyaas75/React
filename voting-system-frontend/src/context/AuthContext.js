// import { createContext, useContext, useState, useEffect } from 'react';
// import authService from '../api/auth';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const currentUser = authService.getCurrentUser();
//     setUser(currentUser);
//     setIsLoading(false);
//   }, []);

//   const login = async (email, password) => {
//     try {
//       const userData = await authService.login(email, password);
//       setUser(userData);
//       return userData;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const logout = () => {
//     authService.logout();
//     setUser(null);
//   };

//   const register = async (name, email, password, role) => {
//     try {
//       await authService.register(name, email, password, role);
//     } catch (error) {
//       throw error;
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, isLoading, login, logout, register }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
// import { createContext, useContext, useState, useEffect } from 'react';
// import authService from '../api/auth';
// import axios from 'axios';

// const API_URL = 'http://localhost:8080/api/auth';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const currentUser = authService.getCurrentUser();
//     setUser(currentUser);
//     setIsLoading(false);
//   }, []);

//   const login = async (email, password) => {
//     try {
//       const userData = await authService.login(email, password);
//       setUser(userData);
//       return userData;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const logout = () => {
//     authService.logout();
//     setUser(null);
//   };

//   const register = async (name, email, password, role) => {
//     try {
//       const response = await axios.post(`${API_URL}/register`, {
//         name,
//         email,
//         password,
//         role
//       });
//       return response.data;
//     } catch (error) {
//       // Enhance error handling to provide more details
//       if (error.response) {
//         // The request was made and the server responded with a status code
//         // that falls out of the range of 2xx
//         throw new Error(error.response.data.message || 'Registration failed');
//       } else if (error.request) {
//         // The request was made but no response was received
//         throw new Error('No response from server. Please try again.');
//       } else {
//         // Something happened in setting up the request
//         throw new Error('Registration error: ' + error.message);
//       }
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ 
//       user, 
//       isLoading, 
//       login, 
//       logout, 
//       register 
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
// import { createContext, useContext, useState, useEffect } from 'react';
// import authService from '../api/auth';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const currentUser = authService.getCurrentUser();
//     setUser(currentUser);
//     setIsLoading(false);
//   }, []);

//   const login = async (email, password) => {
//     try {
//       const userData = await authService.login(email, password);
//       setUser(userData);
//       return userData;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const logout = () => {
//     authService.logout();
//     setUser(null);
//   };

//   const register = async (name, email, password, role = 'USER') => {
//     try {
//       const userData = await authService.register(name, email, password, role);
//       return userData;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const value = { 
//     user, 
//     isLoading, 
//     login, 
//     logout, 
//     register 
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };
// src/context/AuthContext.js
//copy ugu dambeye
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import authService from '../api/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = authService.getToken();
        const currentUser = authService.getCurrentUser();
        
        if (token && currentUser) {
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          setUser(currentUser);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        // Clear invalid auth data
        authService.logout();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authService.login(email, password);
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`;
      setUser(data.user);
      return data;
    } catch (error) {
      // Clear any partial auth data if login fails
      authService.logout();
      throw error;
    }
  };

  const logout = () => {
    authService.logout();
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const value = { 
    user, 
    isLoading, 
    login, 
    logout 
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};