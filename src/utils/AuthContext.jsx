// // // // import React, { createContext, useState, useContext, useEffect } from "react";
// // // // import { authService } from "../services/authService";

// // // // const AuthContext = createContext();

// // // // export const useAuth = () => {
// // // //   const context = useContext(AuthContext);
// // // //   if (!context) {
// // // //     throw new Error("useAuth must be used within an AuthProvider");
// // // //   }
// // // //   return context;
// // // // };

// // // // export const AuthProvider = ({ children }) => {
// // // //   const [user, setUser] = useState(null);
// // // //   const [loading, setLoading] = useState(true);

// // // //   useEffect(() => {
// // // //     const currentUser = authService.getCurrentUser();
// // // //     setUser(currentUser);
// // // //     setLoading(false);
// // // //   }, []);

// // // //   const login = async (credentials) => {
// // // //     try {
// // // //       const response = await authService.login(credentials);
// // // //       localStorage.setItem("token", response.token);
// // // //       localStorage.setItem(
// // // //         "user",
// // // //         JSON.stringify({
// // // //           email: response.email,
// // // //           role: response.role,
// // // //         })
// // // //       );
// // // //       setUser({
// // // //         email: response.email,
// // // //         role: response.role,
// // // //       });
// // // //       return response;
// // // //     } catch (error) {
// // // //       throw error;
// // // //     }
// // // //   };

// // // //   const logout = () => {
// // // //     authService.logout();
// // // //     setUser(null);
// // // //   };

// // // //   const value = {
// // // //     user,
// // // //     login,
// // // //     logout,
// // // //     isAuthenticated: !!user,
// // // //     isAdmin: user && user.role === "ADMIN",
// // // //     loading,
// // // //   };

// // // //   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// // // // };

// // // import React, { createContext, useState, useContext, useEffect } from "react";
// // // import { authService } from "../services/authService";

// // // const AuthContext = createContext();

// // // export const useAuth = () => {
// // //   const context = useContext(AuthContext);
// // //   if (!context) {
// // //     throw new Error("useAuth must be used within an AuthProvider");
// // //   }
// // //   return context;
// // // };

// // // export const AuthProvider = ({ children }) => {
// // //   const [user, setUser] = useState(null);
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     const currentUser = authService.getCurrentUser();
// // //     setUser(currentUser);
// // //     setLoading(false);
// // //   }, []);

// // //   const login = async (credentials) => {
// // //     try {
// // //       const response = await authService.login(credentials);
// // //       localStorage.setItem("token", response.token);
// // //       localStorage.setItem(
// // //         "user",
// // //         JSON.stringify({
// // //           email: response.email,
// // //           role: response.role,
// // //         })
// // //       );
// // //       setUser({
// // //         email: response.email,
// // //         role: response.role,
// // //       });
// // //       return response;
// // //     } catch (error) {
// // //       throw error;
// // //     }
// // //   };

// // //   const logout = () => {
// // //     authService.logout();
// // //     setUser(null);
// // //   };

// // //   const value = {
// // //     user,
// // //     login,
// // //     logout,
// // //     isAuthenticated: !!user,
// // //     isAdmin: user && user.role === "ADMIN",
// // //     loading,
// // //   };

// // //   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// // // };

// // // src/utils/AuthContext.jsx
// // import React, { createContext, useState, useContext, useEffect } from "react";
// // import { authService } from "../services/authService";

// // const AuthContext = createContext();

// // export const useAuth = () => {
// //   const context = useContext(AuthContext);
// //   if (!context) {
// //     throw new Error("useAuth must be used within an AuthProvider");
// //   }
// //   return context;
// // };

// // export const AuthProvider = ({ children }) => {
// //   const [user, setUser] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const currentUser = authService.getCurrentUser();
// //     setUser(currentUser);
// //     setLoading(false);
// //   }, []);

// //   const login = async (credentials) => {
// //     try {
// //       const response = await authService.login(credentials);
// //       localStorage.setItem("token", response.token);
// //       localStorage.setItem(
// //         "user",
// //         JSON.stringify({
// //           email: response.email,
// //           role: response.role,
// //         })
// //       );
// //       setUser({
// //         email: response.email,
// //         role: response.role,
// //       });
// //       return response;
// //     } catch (error) {
// //       throw error;
// //     }
// //   };

// //   const logout = () => {
// //     authService.logout();
// //     setUser(null);
// //   };

// //   const value = {
// //     user,
// //     login,
// //     logout,
// //     isAuthenticated: !!user,
// //     isAdmin: user && user.role === "ADMIN",
// //     isTutor: user && user.role === "TUTOR",
// //     loading,
// //   };

// //   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// // };

// import React, { createContext, useState, useContext, useEffect } from "react";
// import authService from "../services/authService"; // ← default import (no curly braces)

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useAuth must be used within an AuthProvider");
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const currentUser = authService.getCurrentUser();
//     setUser(currentUser);
//     setLoading(false);
//   }, []);

//   const login = async (credentials) => {
//     try {
//       const response = await authService.login(credentials);
//       localStorage.setItem("token", response.token);
//       localStorage.setItem(
//         "user",
//         JSON.stringify({
//           email: response.email,
//           role: response.role,
//           // name?, id?, etc... add more fields if your backend sends them
//         })
//       );
//       setUser({
//         email: response.email,
//         role: response.role,
//       });
//       return response;
//     } catch (error) {
//       throw error?.response?.data || error;
//     }
//   };

//   const logout = () => {
//     authService.logout();
//     setUser(null);
//   };

//   const value = {
//     user,
//     login,
//     logout,
//     isAuthenticated: !!user,
//     isAdmin: user?.role === "ADMIN",
//     isTutor: user?.role === "TUTOR",
//     loading,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };

// src/utils/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";
import authService from "../services/authService";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      localStorage.setItem("token", response.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          email: response.email,
          role: response.role,
          // name?, id?, etc... add more fields if your backend sends them
        })
      );
      setUser({
        email: response.email,
        role: response.role,
      });
      return response;
    } catch (error) {
      throw error?.response?.data || error;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === "ADMIN",
    isTutor: user?.role === "TUTOR",
    isStudent: user?.role === "STUDENT", // Add this line
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
