// // src/services/authService.js
// import API from "./api";

// const authService = {
//   login: async (credentials) => {
//     const response = await API.post("/auth/login", credentials);
//     return response.data;
//   },

//   register: async (userData) => {
//     const response = await API.post("/auth/register", userData);
//     return response.data;
//   },

//   applyToBecomeTutor: async (applicationData) => {
//     const response = await API.post("/auth/apply-tutor", applicationData);
//     return response.data;
//   },

//   getCurrentUser: () => {
//     const userStr = localStorage.getItem("user");
//     return userStr ? JSON.parse(userStr) : null;
//   },

//   logout: () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//   },

//   // New method to get tutor's academic information
//   getTutorAcademicInfo: async () => {
//     const response = await API.get("/auth/tutor/academic-info");
//     return response.data;
//   },

//   // Optional: you can add helper methods
//   isAuthenticated: () => {
//     return !!localStorage.getItem("token");
//   },
//   isAdmin: () => {
//     const user = authService.getCurrentUser();
//     return user?.role === "ADMIN";
//   },
// };

// export default authService;

// src/services/authService.js (updated)
import API from "./api";

const authService = {
  login: async (credentials) => {
    const response = await API.post("/auth/login", credentials);
    return response.data;
  },

  register: async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
  },

  applyToBecomeTutor: async (applicationData) => {
    const response = await API.post("/auth/apply-tutor", applicationData);
    return response.data;
  },

  // New method for upgrading student to tutor
  upgradeToTutor: async (applicationData) => {
    const response = await API.post("/auth/upgrade-to-tutor", applicationData);
    return response.data;
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  // New method to get tutor's academic information
  getTutorAcademicInfo: async () => {
    const response = await API.get("/auth/tutor/academic-info");
    return response.data;
  },

  // Optional: you can add helper methods
  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },

  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user?.role === "ADMIN";
  },
};

export default authService;
