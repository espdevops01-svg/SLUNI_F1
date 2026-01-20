// import axios from "axios";

// // Create an axios instance with base configuration
// const API = axios.create({
//   baseURL: "http://localhost:8080/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   // Add timeout to prevent hanging requests
//   timeout: 10000,
// });

// // Add a request interceptor to include the JWT token in all requests
// API.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     console.log("Making request to:", config.url);
//     return config;
//   },
//   (error) => {
//     console.error("Request error:", error);
//     return Promise.reject(error);
//   }
// );

// // Add a response interceptor to handle common errors
// API.interceptors.response.use(
//   (response) => {
//     console.log("Response received:", response.status);
//     return response;
//   },
//   (error) => {
//     console.error("Response error:", error);
//     if (error.response) {
//       // The request was made and the server responded with a status code
//       // that falls out of the range of 2xx
//       if (error.response.status === 401) {
//         // Unauthorized, token might be expired
//         localStorage.removeItem("token");
//         localStorage.removeItem("user");
//         window.location.href = "/login";
//       }
//     } else if (error.request) {
//       // The request was made but no response was received
//       console.error("No response received:", error.request);
//     } else {
//       // Something happened in setting up the request that triggered an Error
//       console.error("Request setup error:", error.message);
//     }
//     return Promise.reject(error);
//   }
// );

// export default API;

// src/services/api.js (Updated to handle image URLs properly)
import axios from "axios";

// Create an axios instance with base configuration
const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  // Add timeout to prevent hanging requests
  timeout: 10000,
});

// Add a request interceptor to include the JWT token in all requests
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log("Making request to:", config.url);
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  },
);

// Add a response interceptor to handle common errors
API.interceptors.response.use(
  (response) => {
    console.log("Response received:", response.status);
    return response;
  },
  (error) => {
    console.error("Response error:", error);
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      if (error.response.status === 401) {
        // Unauthorized, token might be expired
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.error("No response received:", error.request);
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error("Request setup error:", error.message);
    }
    return Promise.reject(error);
  },
);

export default API;
