// // // // // // import React, { useState } from "react";
// // // // // // import { Link, useNavigate, useLocation } from "react-router-dom";
// // // // // // import { useAuth } from "../utils/AuthContext";

// // // // // // const Login = () => {
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     email: "",
// // // // // //     password: "",
// // // // // //   });
// // // // // //   const [error, setError] = useState("");
// // // // // //   const [loading, setLoading] = useState(false);

// // // // // //   const { login } = useAuth();
// // // // // //   const navigate = useNavigate();
// // // // // //   const location = useLocation();

// // // // // //   const from = location.state?.from?.pathname || "/";

// // // // // //   const handleChange = (e) => {
// // // // // //     const { name, value } = e.target;
// // // // // //     setFormData((prev) => ({
// // // // // //       ...prev,
// // // // // //       [name]: value,
// // // // // //     }));
// // // // // //   };

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     setError("");
// // // // // //     setLoading(true);

// // // // // //     try {
// // // // // //       await login(formData);
// // // // // //       navigate(from, { replace: true });
// // // // // //     } catch (err) {
// // // // // //       setError(
// // // // // //         err.response?.data?.message || "Login failed. Please try again."
// // // // // //       );
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// // // // // //       <div className="max-w-md w-full space-y-8">
// // // // // //         <div>
// // // // // //           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
// // // // // //             Sign in to your account
// // // // // //           </h2>
// // // // // //           <p className="mt-2 text-center text-sm text-gray-600">
// // // // // //             Or{" "}
// // // // // //             <Link
// // // // // //               to="/register"
// // // // // //               className="font-medium text-blue-600 hover:text-blue-500"
// // // // // //             >
// // // // // //               create a new account
// // // // // //             </Link>
// // // // // //           </p>
// // // // // //         </div>
// // // // // //         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
// // // // // //           <div className="rounded-md shadow-sm -space-y-px">
// // // // // //             <div>
// // // // // //               <label htmlFor="email" className="sr-only">
// // // // // //                 Email address
// // // // // //               </label>
// // // // // //               <input
// // // // // //                 id="email"
// // // // // //                 name="email"
// // // // // //                 type="email"
// // // // // //                 autoComplete="email"
// // // // // //                 required
// // // // // //                 className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // // //                 placeholder="Email address"
// // // // // //                 value={formData.email}
// // // // // //                 onChange={handleChange}
// // // // // //               />
// // // // // //             </div>
// // // // // //             <div>
// // // // // //               <label htmlFor="password" className="sr-only">
// // // // // //                 Password
// // // // // //               </label>
// // // // // //               <input
// // // // // //                 id="password"
// // // // // //                 name="password"
// // // // // //                 type="password"
// // // // // //                 autoComplete="current-password"
// // // // // //                 required
// // // // // //                 className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // // //                 placeholder="Password"
// // // // // //                 value={formData.password}
// // // // // //                 onChange={handleChange}
// // // // // //               />
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           {error && <div className="text-red-600 text-sm">{error}</div>}

// // // // // //           <div>
// // // // // //             <button
// // // // // //               type="submit"
// // // // // //               disabled={loading}
// // // // // //               className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
// // // // // //             >
// // // // // //               {loading ? "Signing in..." : "Sign in"}
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </form>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default Login;

// // // // // // import React, { useState } from "react";
// // // // // // import { Link, useNavigate, useLocation } from "react-router-dom";
// // // // // // import { useAuth } from "../utils/AuthContext";

// // // // // // const Login = () => {
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     email: "",
// // // // // //     password: "",
// // // // // //   });
// // // // // //   const [error, setError] = useState("");
// // // // // //   const [loading, setLoading] = useState(false);

// // // // // //   const { login } = useAuth();
// // // // // //   const navigate = useNavigate();
// // // // // //   const location = useLocation();

// // // // // //   const from = location.state?.from?.pathname || "/";

// // // // // //   const handleChange = (e) => {
// // // // // //     const { name, value } = e.target;
// // // // // //     setFormData((prev) => ({
// // // // // //       ...prev,
// // // // // //       [name]: value,
// // // // // //     }));
// // // // // //   };

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     setError("");
// // // // // //     setLoading(true);

// // // // // //     try {
// // // // // //       const response = await login(formData);
// // // // // //       console.log("Login successful:", response);
// // // // // //       navigate(from, { replace: true });
// // // // // //     } catch (err) {
// // // // // //       console.error("Login error:", err);
// // // // // //       if (err.response) {
// // // // // //         // The request was made and the server responded with a status code
// // // // // //         // that falls out of the range of 2xx
// // // // // //         setError(
// // // // // //           err.response.data.message || `Server error: ${err.response.status}`
// // // // // //         );
// // // // // //       } else if (err.request) {
// // // // // //         // The request was made but no response was received
// // // // // //         setError("No response from server. Please check your connection.");
// // // // // //       } else {
// // // // // //         // Something happened in setting up the request that triggered an Error
// // // // // //         setError("Login failed. Please try again.");
// // // // // //       }
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// // // // // //       <div className="max-w-md w-full space-y-8">
// // // // // //         <div>
// // // // // //           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
// // // // // //             Sign in to your account
// // // // // //           </h2>
// // // // // //           <p className="mt-2 text-center text-sm text-gray-600">
// // // // // //             Or{" "}
// // // // // //             <Link
// // // // // //               to="/register"
// // // // // //               className="font-medium text-blue-600 hover:text-blue-500"
// // // // // //             >
// // // // // //               create a new account
// // // // // //             </Link>
// // // // // //           </p>
// // // // // //         </div>
// // // // // //         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
// // // // // //           <div className="rounded-md shadow-sm -space-y-px">
// // // // // //             <div>
// // // // // //               <label htmlFor="email" className="sr-only">
// // // // // //                 Email address
// // // // // //               </label>
// // // // // //               <input
// // // // // //                 id="email"
// // // // // //                 name="email"
// // // // // //                 type="email"
// // // // // //                 autoComplete="email"
// // // // // //                 required
// // // // // //                 className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // // //                 placeholder="Email address"
// // // // // //                 value={formData.email}
// // // // // //                 onChange={handleChange}
// // // // // //               />
// // // // // //             </div>
// // // // // //             <div>
// // // // // //               <label htmlFor="password" className="sr-only">
// // // // // //                 Password
// // // // // //               </label>
// // // // // //               <input
// // // // // //                 id="password"
// // // // // //                 name="password"
// // // // // //                 type="password"
// // // // // //                 autoComplete="current-password"
// // // // // //                 required
// // // // // //                 className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // // //                 placeholder="Password"
// // // // // //                 value={formData.password}
// // // // // //                 onChange={handleChange}
// // // // // //               />
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           {error && <div className="text-red-600 text-sm">{error}</div>}

// // // // // //           <div>
// // // // // //             <button
// // // // // //               type="submit"
// // // // // //               disabled={loading}
// // // // // //               className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
// // // // // //             >
// // // // // //               {loading ? "Signing in..." : "Sign in"}
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </form>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default Login;

// // // // // // src/pages/Login.js
// // // // // import React, { useState } from "react";
// // // // // import { Link, useNavigate, useLocation } from "react-router-dom";
// // // // // import { useAuth } from "../utils/AuthContext";

// // // // // const Login = () => {
// // // // //   const [formData, setFormData] = useState({
// // // // //     email: "",
// // // // //     password: "",
// // // // //   });
// // // // //   const [error, setError] = useState("");
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const { login } = useAuth();
// // // // //   const navigate = useNavigate();
// // // // //   const location = useLocation();
// // // // //   const from = location.state?.from?.pathname || "/";

// // // // //   const handleChange = (e) => {
// // // // //     const { name, value } = e.target;
// // // // //     setFormData((prev) => ({
// // // // //       ...prev,
// // // // //       [name]: value,
// // // // //     }));
// // // // //   };

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setError("");
// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const response = await login(formData);
// // // // //       console.log("Login successful:", response);
// // // // //       navigate(from, { replace: true });
// // // // //     } catch (err) {
// // // // //       console.error("Login error:", err);
// // // // //       if (err.response) {
// // // // //         setError(
// // // // //           err.response.data.message || `Server error: ${err.response.status}`
// // // // //         );
// // // // //       } else if (err.request) {
// // // // //         setError("No response from server. Please check your connection.");
// // // // //       } else {
// // // // //         setError("Login failed. Please try again.");
// // // // //       }
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
// // // // //       <div className="max-w-md w-full space-y-8">
// // // // //         <div className="bg-white p-8 rounded-xl shadow-lg">
// // // // //           <div className="text-center">
// // // // //             <h1 className="text-3xl font-bold text-blue-600 mb-2">SLuni</h1>
// // // // //             <h2 className="text-xl text-gray-600">Sign in to your account</h2>
// // // // //           </div>

// // // // //           <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
// // // // //             <div className="space-y-4">
// // // // //               <div>
// // // // //                 <label
// // // // //                   htmlFor="email"
// // // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // // //                 >
// // // // //                   Email address
// // // // //                 </label>
// // // // //                 <input
// // // // //                   id="email"
// // // // //                   name="email"
// // // // //                   type="email"
// // // // //                   autoComplete="email"
// // // // //                   required
// // // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                   placeholder="Enter your email"
// // // // //                   value={formData.email}
// // // // //                   onChange={handleChange}
// // // // //                 />
// // // // //               </div>
// // // // //               <div>
// // // // //                 <label
// // // // //                   htmlFor="password"
// // // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // // //                 >
// // // // //                   Password
// // // // //                 </label>
// // // // //                 <input
// // // // //                   id="password"
// // // // //                   name="password"
// // // // //                   type="password"
// // // // //                   autoComplete="current-password"
// // // // //                   required
// // // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                   placeholder="Enter your password"
// // // // //                   value={formData.password}
// // // // //                   onChange={handleChange}
// // // // //                 />
// // // // //               </div>
// // // // //             </div>

// // // // //             {error && (
// // // // //               <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm">
// // // // //                 {error}
// // // // //               </div>
// // // // //             )}

// // // // //             <div>
// // // // //               <button
// // // // //                 type="submit"
// // // // //                 disabled={loading}
// // // // //                 className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition duration-150 ease-in-out"
// // // // //               >
// // // // //                 {loading ? "Signing in..." : "Sign in"}
// // // // //               </button>
// // // // //             </div>

// // // // //             <div className="text-center mt-4">
// // // // //               <p className="text-sm text-gray-600">
// // // // //                 Don't have an account?{" "}
// // // // //                 <Link
// // // // //                   to="/register"
// // // // //                   className="font-medium text-blue-600 hover:text-blue-500"
// // // // //                 >
// // // // //                   Create a new account
// // // // //                 </Link>
// // // // //               </p>
// // // // //             </div>
// // // // //           </form>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Login;

// // // // // src/pages/Login.js (updated)
// // // // import React, { useState, useEffect } from "react";
// // // // import { Link, useNavigate, useLocation } from "react-router-dom";
// // // // import { useAuth } from "../utils/AuthContext";

// // // // const Login = () => {
// // // //   const [formData, setFormData] = useState({
// // // //     email: "",
// // // //     password: "",
// // // //   });
// // // //   const [error, setError] = useState("");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [message, setMessage] = useState("");
// // // //   const { login } = useAuth();
// // // //   const navigate = useNavigate();
// // // //   const location = useLocation();
// // // //   const from = location.state?.from?.pathname || "/";

// // // //   // Check for tutor application message in URL
// // // //   useEffect(() => {
// // // //     const urlParams = new URLSearchParams(location.search);
// // // //     if (urlParams.get("message") === "tutor_application") {
// // // //       setMessage(
// // // //         "Your tutor application has been submitted successfully. Please wait for admin approval before logging in as a tutor.",
// // // //       );
// // // //     }
// // // //   }, [location.search]);

// // // //   const handleChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setFormData((prev) => ({
// // // //       ...prev,
// // // //       [name]: value,
// // // //     }));
// // // //   };

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     setError("");
// // // //     setLoading(true);

// // // //     try {
// // // //       const response = await login(formData);
// // // //       console.log("Login successful:", response);
// // // //       navigate(from, { replace: true });
// // // //     } catch (err) {
// // // //       console.error("Login error:", err);
// // // //       if (err.response) {
// // // //         setError(
// // // //           err.response.data.message || `Server error: ${err.response.status}`,
// // // //         );
// // // //       } else if (err.request) {
// // // //         setError("No response from server. Please check your connection.");
// // // //       } else {
// // // //         setError("Login failed. Please try again.");
// // // //       }
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
// // // //       <div className="max-w-md w-full space-y-8">
// // // //         <div className="bg-white p-8 rounded-xl shadow-lg">
// // // //           <div className="text-center">
// // // //             <h1 className="text-3xl font-bold text-blue-600 mb-2">SLuni</h1>
// // // //             <h2 className="text-xl text-gray-600">Sign in to your account</h2>
// // // //           </div>

// // // //           {/* Display message if present */}
// // // //           {message && (
// // // //             <div className="bg-green-50 border-l-4 border-green-500 p-4 text-green-700 text-sm mb-4">
// // // //               {message}
// // // //             </div>
// // // //           )}

// // // //           <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
// // // //             <div className="space-y-4">
// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="email"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   Email address
// // // //                 </label>
// // // //                 <input
// // // //                   id="email"
// // // //                   name="email"
// // // //                   type="email"
// // // //                   autoComplete="email"
// // // //                   required
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Enter your email"
// // // //                   value={formData.email}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>
// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="password"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   Password
// // // //                 </label>
// // // //                 <input
// // // //                   id="password"
// // // //                   name="password"
// // // //                   type="password"
// // // //                   autoComplete="current-password"
// // // //                   required
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Enter your password"
// // // //                   value={formData.password}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>
// // // //             </div>

// // // //             {error && (
// // // //               <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm">
// // // //                 {error}
// // // //               </div>
// // // //             )}

// // // //             <div>
// // // //               <button
// // // //                 type="submit"
// // // //                 disabled={loading}
// // // //                 className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition duration-150 ease-in-out"
// // // //               >
// // // //                 {loading ? "Signing in..." : "Sign in"}
// // // //               </button>
// // // //             </div>

// // // //             <div className="text-center mt-4">
// // // //               <p className="text-sm text-gray-600">
// // // //                 Don't have an account?{" "}
// // // //                 <Link
// // // //                   to="/register"
// // // //                   className="font-medium text-blue-600 hover:text-blue-500"
// // // //                 >
// // // //                   Create a new account
// // // //                 </Link>
// // // //               </p>
// // // //             </div>
// // // //           </form>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // // export default Login;

// // // // import React, { useState, useEffect } from "react";
// // // // import { Link, useNavigate, useLocation } from "react-router-dom";
// // // // import { useAuth } from "../utils/AuthContext";

// // // // const Login = () => {
// // // //   const [formData, setFormData] = useState({
// // // //     email: "",
// // // //     password: "",
// // // //   });
// // // //   const [error, setError] = useState("");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [message, setMessage] = useState("");
// // // //   const { login } = useAuth();
// // // //   const navigate = useNavigate();
// // // //   const location = useLocation();
// // // //   const from = location.state?.from?.pathname || "/";

// // // //   // Check for tutor application message in URL
// // // //   useEffect(() => {
// // // //     const urlParams = new URLSearchParams(location.search);
// // // //     if (urlParams.get("message") === "tutor_application") {
// // // //       setMessage(
// // // //         "Your tutor application has been submitted successfully. Please wait for admin approval before logging in as a tutor.",
// // // //       );
// // // //     }
// // // //   }, [location.search]);

// // // //   const handleChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setFormData((prev) => ({
// // // //       ...prev,
// // // //       [name]: value,
// // // //     }));
// // // //   };

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     setError("");
// // // //     setLoading(true);

// // // //     try {
// // // //       const response = await login(formData);
// // // //       console.log("Login successful:", response);
// // // //       navigate(from, { replace: true });
// // // //     } catch (err) {
// // // //       console.error("Login error:", err);
// // // //       if (err.response) {
// // // //         setError(
// // // //           err.response.data.message || `Server error: ${err.response.status}`,
// // // //         );
// // // //       } else if (err.request) {
// // // //         setError("No response from server. Please check your connection.");
// // // //       } else {
// // // //         setError("Login failed. Please try again.");
// // // //       }
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div
// // // //       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
// // // //                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
// // // //     >
// // // //       <div className="max-w-md w-full">
// // // //         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
// // // //           <div className="text-center mb-8">
// // // //             <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
// // // //               <svg
// // // //                 className="h-10 w-10 text-white"
// // // //                 fill="none"
// // // //                 viewBox="0 0 24 24"
// // // //                 stroke="currentColor"
// // // //               >
// // // //                 <path
// // // //                   strokeLinecap="round"
// // // //                   strokeLinejoin="round"
// // // //                   strokeWidth={2}
// // // //                   d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
// // // //                 />
// // // //               </svg>
// // // //             </div>
// // // //             <h1 className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
// // // //               SLuni
// // // //             </h1>
// // // //             <h2 className="text-xl text-gray-600 dark:text-gray-300">
// // // //               Sign in to your account
// // // //             </h2>
// // // //           </div>

// // // //           {/* Display message if present */}
// // // //           {message && (
// // // //             <div className="bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500 p-5 text-green-700 dark:text-green-300 rounded-2xl mb-6">
// // // //               {message}
// // // //             </div>
// // // //           )}

// // // //           <form className="space-y-6" onSubmit={handleSubmit}>
// // // //             <div className="space-y-5">
// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="email"
// // // //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// // // //                 >
// // // //                   Email address
// // // //                 </label>
// // // //                 <input
// // // //                   id="email"
// // // //                   name="email"
// // // //                   type="email"
// // // //                   autoComplete="email"
// // // //                   required
// // // //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// // // //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// // // //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// // // //                   placeholder="Enter your email"
// // // //                   value={formData.email}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>
// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="password"
// // // //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// // // //                 >
// // // //                   Password
// // // //                 </label>
// // // //                 <input
// // // //                   id="password"
// // // //                   name="password"
// // // //                   type="password"
// // // //                   autoComplete="current-password"
// // // //                   required
// // // //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// // // //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// // // //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// // // //                   placeholder="Enter your password"
// // // //                   value={formData.password}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>
// // // //             </div>

// // // //             {error && (
// // // //               <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-5 text-red-700 dark:text-red-300 rounded-2xl">
// // // //                 {error}
// // // //               </div>
// // // //             )}

// // // //             <div>
// // // //               <button
// // // //                 type="submit"
// // // //                 disabled={loading}
// // // //                 className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
// // // //               >
// // // //                 {loading ? "Signing in..." : "Sign in"}
// // // //               </button>
// // // //             </div>

// // // //             <div className="text-center mt-6">
// // // //               <p className="text-gray-600 dark:text-gray-400">
// // // //                 Don't have an account?{" "}
// // // //                 <Link
// // // //                   to="/register"
// // // //                   className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
// // // //                 >
// // // //                   Create a new account
// // // //                 </Link>
// // // //               </p>
// // // //             </div>
// // // //           </form>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Login;

// // // // src/pages/Login.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { Link, useNavigate, useLocation } from "react-router-dom";
// // // import { useAuth } from "../utils/AuthContext";

// // // const Login = () => {
// // //   const [formData, setFormData] = useState({
// // //     email: "",
// // //     password: "",
// // //   });
// // //   const [error, setError] = useState("");
// // //   const [loading, setLoading] = useState(false);
// // //   const [message, setMessage] = useState("");
// // //   const { login } = useAuth();
// // //   const navigate = useNavigate();
// // //   const location = useLocation();
// // //   const from = location.state?.from?.pathname || "/";

// // //   // Check for tutor application message in URL
// // //   useEffect(() => {
// // //     const urlParams = new URLSearchParams(location.search);
// // //     if (urlParams.get("message") === "tutor_application") {
// // //       setMessage(
// // //         "Your tutor application has been submitted successfully. Please wait for admin approval before logging in as a tutor.",
// // //       );
// // //     }
// // //   }, [location.search]);

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       [name]: value,
// // //     }));
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setError("");
// // //     setLoading(true);

// // //     try {
// // //       const response = await login(formData);
// // //       console.log("Login successful:", response);
// // //       navigate(from, { replace: true });
// // //     } catch (err) {
// // //       console.error("Login error:", err);
// // //       if (err.response) {
// // //         setError(
// // //           err.response.data.message || `Server error: ${err.response.status}`,
// // //         );
// // //       } else if (err.request) {
// // //         setError("No response from server. Please check your connection.");
// // //       } else {
// // //         setError("Login failed. Please try again.");
// // //       }
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <div
// // //       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
// // //                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
// // //     >
// // //       <div className="max-w-md w-full">
// // //         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
// // //           <div className="text-center mb-8">
// // //             <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
// // //               <svg
// // //                 className="h-10 w-10 text-white"
// // //                 fill="none"
// // //                 viewBox="0 0 24 24"
// // //                 stroke="currentColor"
// // //               >
// // //                 <path
// // //                   strokeLinecap="round"
// // //                   strokeLinejoin="round"
// // //                   strokeWidth={2}
// // //                   d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
// // //                 />
// // //               </svg>
// // //             </div>
// // //             <h1 className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
// // //               SLUNI..LK
// // //             </h1>
// // //             <h2 className="text-xl text-gray-600 dark:text-gray-300">
// // //               Sign in to your account
// // //             </h2>
// // //           </div>

// // //           {/* Display message if present */}
// // //           {message && (
// // //             <div className="bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500 p-5 text-green-700 dark:text-green-300 rounded-2xl mb-6">
// // //               {message}
// // //             </div>
// // //           )}

// // //           <form className="space-y-6" onSubmit={handleSubmit}>
// // //             <div className="space-y-5">
// // //               <div>
// // //                 <label
// // //                   htmlFor="email"
// // //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// // //                 >
// // //                   Email address
// // //                 </label>
// // //                 <input
// // //                   id="email"
// // //                   name="email"
// // //                   type="email"
// // //                   autoComplete="email"
// // //                   required
// // //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// // //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// // //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// // //                   placeholder="Enter your email"
// // //                   value={formData.email}
// // //                   onChange={handleChange}
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label
// // //                   htmlFor="password"
// // //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// // //                 >
// // //                   Password
// // //                 </label>
// // //                 <input
// // //                   id="password"
// // //                   name="password"
// // //                   type="password"
// // //                   autoComplete="current-password"
// // //                   required
// // //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// // //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// // //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// // //                   placeholder="Enter your password"
// // //                   value={formData.password}
// // //                   onChange={handleChange}
// // //                 />
// // //               </div>
// // //             </div>

// // //             {error && (
// // //               <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-5 text-red-700 dark:text-red-300 rounded-2xl">
// // //                 {error}
// // //               </div>
// // //             )}

// // //             <div>
// // //               <button
// // //                 type="submit"
// // //                 disabled={loading}
// // //                 className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
// // //               >
// // //                 {loading ? "Signing in..." : "Sign in"}
// // //               </button>
// // //             </div>

// // //             <div className="text-center mt-6">
// // //               <p className="text-gray-600 dark:text-gray-400">
// // //                 Don't have an account?{" "}
// // //                 <Link
// // //                   to="/register"
// // //                   className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
// // //                 >
// // //                   Create a new account
// // //                 </Link>
// // //               </p>
// // //             </div>
// // //           </form>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Login;

// // // src/pages/Login.jsx
// // import React, { useState, useEffect } from "react";
// // import { Link, useNavigate, useLocation } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";

// // const Login = () => {
// //   const [formData, setFormData] = useState({
// //     email: "",
// //     password: "",
// //   });
// //   const [error, setError] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const { login } = useAuth();
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const from = location.state?.from?.pathname || "/";

// //   // Check for tutor application message in URL
// //   useEffect(() => {
// //     const urlParams = new URLSearchParams(location.search);
// //     if (urlParams.get("message") === "tutor_application") {
// //       setMessage(
// //         "Your tutor application has been submitted successfully. Please wait for admin approval before logging in as a tutor.",
// //       );
// //     }
// //   }, [location.search]);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setLoading(true);

// //     try {
// //       const response = await login(formData);
// //       console.log("Login successful:", response);
// //       navigate(from, { replace: true });
// //     } catch (err) {
// //       console.error("Login error:", err);
// //       if (err.response) {
// //         setError(
// //           err.response.data.message || `Server error: ${err.response.status}`,
// //         );
// //       } else if (err.request) {
// //         setError("No response from server. Please check your connection.");
// //       } else {
// //         setError("Login failed. Please try again.");
// //       }
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div
// //       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
// //                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
// //     >
// //       <div className="max-w-md w-full">
// //         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
// //           <div className="text-center mb-8">
// //             <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
// //               <svg
// //                 className="h-10 w-10 text-white"
// //                 fill="none"
// //                 viewBox="0 0 24 24"
// //                 stroke="currentColor"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth={2}
// //                   d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
// //                 />
// //               </svg>
// //             </div>
// //             <h1 className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
// //               SLUNI..LK
// //             </h1>
// //             <h2 className="text-xl text-gray-600 dark:text-gray-300">
// //               Sign in to your account
// //             </h2>
// //           </div>

// //           {/* Display message if present */}
// //           {message && (
// //             <div className="bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500 p-5 text-green-700 dark:text-green-300 rounded-2xl mb-6">
// //               {message}
// //             </div>
// //           )}

// //           <form className="space-y-6" onSubmit={handleSubmit}>
// //             <div className="space-y-5">
// //               <div>
// //                 <label
// //                   htmlFor="email"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   Email address
// //                 </label>
// //                 <input
// //                   id="email"
// //                   name="email"
// //                   type="email"
// //                   autoComplete="email"
// //                   required
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                   placeholder="Enter your email"
// //                   value={formData.email}
// //                   onChange={handleChange}
// //                 />
// //               </div>
// //               <div>
// //                 <label
// //                   htmlFor="password"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   Password
// //                 </label>
// //                 <input
// //                   id="password"
// //                   name="password"
// //                   type="password"
// //                   autoComplete="current-password"
// //                   required
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                   placeholder="Enter your password"
// //                   value={formData.password}
// //                   onChange={handleChange}
// //                 />
// //               </div>
// //             </div>

// //             {error && (
// //               <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-5 text-red-700 dark:text-red-300 rounded-2xl">
// //                 {error}
// //               </div>
// //             )}

// //             <div>
// //               <button
// //                 type="submit"
// //                 disabled={loading}
// //                 className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
// //               >
// //                 {loading ? "Signing in..." : "Sign in"}
// //               </button>
// //             </div>

// //             <div className="text-center mt-6">
// //               <p className="text-gray-600 dark:text-gray-400">
// //                 Don't have an account?{" "}
// //                 <Link
// //                   to="/register"
// //                   className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
// //                 >
// //                   Create a new account
// //                 </Link>
// //               </p>
// //             </div>
// //           </form>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Login;
// import React, { useState, useEffect } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const from = location.state?.from?.pathname || "/";

//   // Check for tutor application message in URL
//   useEffect(() => {
//     const urlParams = new URLSearchParams(location.search);
//     if (urlParams.get("message") === "tutor_application") {
//       setMessage(
//         "Your tutor application has been submitted successfully. Please wait for admin approval before logging in as a tutor.",
//       );
//     }
//   }, [location.search]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//     // Clear error when user starts typing
//     if (error) setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await login(formData);
//       console.log("Login successful:", response);
//       navigate(from, { replace: true });
//     } catch (err) {
//       console.error("Login error:", err);
//       // Handle different error types
//       if (err.response) {
//         // Handle specific status codes
//         if (err.response.status === 401 || err.response.status === 403) {
//           setError("Invalid email or password. Please try again.");
//         } else if (err.response.status === 404) {
//           setError("User not found. Please check your email or register.");
//         } else {
//           setError(
//             err.response.data.message || "Login failed. Please try again.",
//           );
//         }
//       } else if (err.request) {
//         setError("Network error. Please check your connection and try again.");
//       } else {
//         setError("An unexpected error occurred. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
//                       dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30
//                       flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8"
//     >
//       <div className="w-full max-w-md">
//         <div
//           className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg rounded-3xl shadow-2xl
//                         border border-gray-200/50 dark:border-gray-700/50 p-6 sm:p-8"
//         >
//           <div className="text-center mb-6 sm:mb-8">
//             <div
//               className="mx-auto flex items-center justify-center h-14 w-14 sm:h-16 sm:w-16
//                             rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 mb-4"
//             >
//               <svg
//                 className="h-8 w-8 sm:h-10 sm:w-10 text-white"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
//                 />
//               </svg>
//             </div>
//             <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
//               SLUNI..LK
//             </h1>
//             <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300">
//               Sign in to your account
//             </p>
//           </div>

//           {/* Display message if present */}
//           {message && (
//             <div
//               className="bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500
//                             p-4 text-green-700 dark:text-green-300 rounded-xl mb-6"
//             >
//               <p className="text-sm sm:text-base">{message}</p>
//             </div>
//           )}

//           <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
//             <div className="space-y-4 sm:space-y-5">
//               <div>
//                 <label
//                   htmlFor="email"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2
//                              text-sm sm:text-base"
//                 >
//                   Email address
//                 </label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   className="w-full px-4 py-3 sm:px-5 sm:py-4 border border-gray-300 dark:border-gray-600
//                            rounded-xl sm:rounded-2xl bg-white dark:bg-gray-700
//                            text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500
//                            focus:border-indigo-500 text-sm sm:text-base transition-all duration-200"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="password"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2
//                              text-sm sm:text-base"
//                 >
//                   Password
//                 </label>
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   autoComplete="current-password"
//                   required
//                   className="w-full px-4 py-3 sm:px-5 sm:py-4 border border-gray-300 dark:border-gray-600
//                            rounded-xl sm:rounded-2xl bg-white dark:bg-gray-700
//                            text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500
//                            focus:border-indigo-500 text-sm sm:text-base transition-all duration-200"
//                   placeholder="Enter your password"
//                   value={formData.password}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             {error && (
//               <div
//                 className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500
//                               p-4 text-red-700 dark:text-red-300 rounded-xl animate-pulse"
//               >
//                 <p className="text-sm sm:text-base font-medium">{error}</p>
//               </div>
//             )}

//             <div className="pt-2">
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="group relative w-full flex justify-center py-3 sm:py-4 px-4
//                          border border-transparent text-base sm:text-lg font-bold
//                          rounded-xl sm:rounded-2xl text-white
//                          bg-gradient-to-r from-indigo-600 to-purple-600
//                          hover:from-indigo-700 hover:to-purple-700
//                          focus:outline-none focus:ring-2 focus:ring-offset-2
//                          focus:ring-indigo-500 disabled:opacity-50
//                          transition-all duration-300 transform hover:scale-[1.02]
//                          shadow-lg disabled:cursor-not-allowed"
//               >
//                 {loading ? (
//                   <span className="flex items-center">
//                     <svg
//                       className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                     >
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       ></circle>
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       ></path>
//                     </svg>
//                     Signing in...
//                   </span>
//                 ) : (
//                   "Sign in"
//                 )}
//               </button>
//             </div>

//             <div className="text-center mt-6">
//               <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
//                 Don't have an account?{" "}
//                 <Link
//                   to="/register"
//                   className="font-medium text-indigo-600 dark:text-indigo-400
//                            hover:text-indigo-800 dark:hover:text-indigo-300
//                            transition-colors duration-200"
//                 >
//                   Create a new account
//                 </Link>
//               </p>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false); // State for password visibility
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  // Check for tutor application message in URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    if (urlParams.get("message") === "tutor_application") {
      setMessage(
        "Your tutor application has been submitted successfully. Please wait for admin approval before logging in as a tutor.",
      );
    }
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await login(formData);
      console.log("Login successful:", response);
      navigate(from, { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      // Handle different error types
      if (err.response) {
        // Handle specific status codes
        if (err.response.status === 401 || err.response.status === 403) {
          setError("Invalid email or password. Please try again.");
        } else if (err.response.status === 404) {
          setError("User not found. Please check your email or register.");
        } else {
          setError(
            err.response.data.message || "Login failed. Please try again.",
          );
        }
      } else if (err.request) {
        setError("Network error. Please check your connection and try again.");
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                      dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 
                      flex items-center justify-center px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-md">
        <div
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg rounded-2xl shadow-2xl 
                        border border-gray-200/50 dark:border-gray-700/50 p-4 sm:p-6"
        >
          <div className="text-center mb-4 sm:mb-6">
            <div
              className="mx-auto flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 
                            rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 mb-3"
            >
              <svg
                className="h-7 w-7 sm:h-9 sm:w-9 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
              SLUNI..LK
            </h1>
            <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300">
              Sign in to your account
            </p>
          </div>

          {/* Display message if present */}
          {message && (
            <div
              className="bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500 
                            p-3 text-green-700 dark:text-green-300 rounded-xl mb-4"
            >
              <p className="text-sm">{message}</p>
            </div>
          )}

          <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                             text-sm"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-2.5 sm:px-4 sm:py-3 border border-gray-300 dark:border-gray-600 
                           rounded-lg sm:rounded-xl bg-white dark:bg-gray-700 
                           text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 
                           focus:border-indigo-500 text-sm transition-all duration-200"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                             text-sm"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    className="w-full px-4 py-2.5 sm:px-4 sm:py-3 pr-10 border border-gray-300 dark:border-gray-600 
                             rounded-lg sm:rounded-xl bg-white dark:bg-gray-700 
                             text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 
                             focus:border-indigo-500 text-sm transition-all duration-200"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? (
                      <svg
                        className="h-5 w-5 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="h-5 w-5 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div
                className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 
                              p-3 text-red-700 dark:text-red-300 rounded-xl animate-pulse"
              >
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-2.5 sm:py-3 px-4 
                         border border-transparent text-sm sm:text-base font-bold 
                         rounded-lg sm:rounded-xl text-white 
                         bg-gradient-to-r from-indigo-600 to-purple-600 
                         hover:from-indigo-700 hover:to-purple-700 
                         focus:outline-none focus:ring-2 focus:ring-offset-2 
                         focus:ring-indigo-500 disabled:opacity-50 
                         transition-all duration-300 transform hover:scale-[1.02] 
                         shadow-lg disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  "Sign in"
                )}
              </button>
            </div>

            <div className="text-center mt-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-medium text-indigo-600 dark:text-indigo-400 
                           hover:text-indigo-800 dark:hover:text-indigo-300 
                           transition-colors duration-200"
                >
                  Create a new account
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
