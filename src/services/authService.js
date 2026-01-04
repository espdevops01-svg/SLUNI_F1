import API from "./api";

export const authService = {
  // Login user
  login: async (credentials) => {
    const response = await API.post("/auth/login", credentials);
    return response.data;
  },

  // Register user
  register: async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
  },

  // Apply to become a tutor
  applyToBecomeTutor: async (applicationData) => {
    const response = await API.post("/auth/apply-tutor", applicationData);
    return response.data;
  },

  // Logout user
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  // Get current user
  getCurrentUser: () => {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },

  // Check if user has admin role
  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user && user.role === "ADMIN";
  },
};
