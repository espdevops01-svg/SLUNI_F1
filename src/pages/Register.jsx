// // import React, { useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { authService } from "../services/authService";

// // const Register = () => {
// //   const [formData, setFormData] = useState({
// //     fullName: "",
// //     email: "",
// //     password: "",
// //     confirmPassword: "",
// //     role: "STUDENT",
// //     universityId: "",
// //     departmentId: "",
// //     degreeId: "",
// //     academicYear: "",
// //     qualifications: "",
// //     expertiseSubjects: "",
// //   });
// //   const [error, setError] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [success, setSuccess] = useState(false);

// //   const navigate = useNavigate();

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

// //     if (formData.password !== formData.confirmPassword) {
// //       setError("Passwords do not match");
// //       setLoading(false);
// //       return;
// //     }

// //     try {
// //       const { confirmPassword, ...registerData } = formData;

// //       // Only include tutor-specific fields if role is TUTOR
// //       if (registerData.role !== "TUTOR") {
// //         delete registerData.qualifications;
// //         delete registerData.expertiseSubjects;
// //       }

// //       // Only include student-specific fields if role is STUDENT
// //       if (registerData.role !== "STUDENT") {
// //         delete registerData.universityId;
// //         delete registerData.departmentId;
// //         delete registerData.degreeId;
// //         delete registerData.academicYear;
// //       }

// //       await authService.register(registerData);
// //       setSuccess(true);
// //       setTimeout(() => {
// //         navigate("/login");
// //       }, 2000);
// //     } catch (err) {
// //       setError(
// //         err.response?.data?.message || "Registration failed. Please try again."
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (success) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// //         <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
// //           <div className="text-center">
// //             <svg
// //               className="mx-auto h-12 w-12 text-green-500"
// //               fill="none"
// //               viewBox="0 0 24 24"
// //               stroke="currentColor"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeWidth="2"
// //                 d="M5 13l4 4L19 7"
// //               />
// //             </svg>
// //             <h2 className="mt-4 text-xl font-semibold text-gray-900">
// //               Registration Successful!
// //             </h2>
// //             <p className="mt-2 text-sm text-gray-600">
// //               You will be redirected to the login page.
// //             </p>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// //       <div className="max-w-md w-full space-y-8">
// //         <div>
// //           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
// //             Create your account
// //           </h2>
// //           <p className="mt-2 text-center text-sm text-gray-600">
// //             Or{" "}
// //             <Link
// //               to="/login"
// //               className="font-medium text-blue-600 hover:text-blue-500"
// //             >
// //               sign in to your existing account
// //             </Link>
// //           </p>
// //         </div>
// //         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
// //           <div className="space-y-4">
// //             <div>
// //               <label
// //                 htmlFor="fullName"
// //                 className="block text-sm font-medium text-gray-700"
// //               >
// //                 Full Name
// //               </label>
// //               <input
// //                 id="fullName"
// //                 name="fullName"
// //                 type="text"
// //                 required
// //                 className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                 placeholder="Full Name"
// //                 value={formData.fullName}
// //                 onChange={handleChange}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="email"
// //                 className="block text-sm font-medium text-gray-700"
// //               >
// //                 Email Address
// //               </label>
// //               <input
// //                 id="email"
// //                 name="email"
// //                 type="email"
// //                 autoComplete="email"
// //                 required
// //                 className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                 placeholder="Email Address"
// //                 value={formData.email}
// //                 onChange={handleChange}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="password"
// //                 className="block text-sm font-medium text-gray-700"
// //               >
// //                 Password
// //               </label>
// //               <input
// //                 id="password"
// //                 name="password"
// //                 type="password"
// //                 autoComplete="new-password"
// //                 required
// //                 className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                 placeholder="Password"
// //                 value={formData.password}
// //                 onChange={handleChange}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="confirmPassword"
// //                 className="block text-sm font-medium text-gray-700"
// //               >
// //                 Confirm Password
// //               </label>
// //               <input
// //                 id="confirmPassword"
// //                 name="confirmPassword"
// //                 type="password"
// //                 autoComplete="new-password"
// //                 required
// //                 className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                 placeholder="Confirm Password"
// //                 value={formData.confirmPassword}
// //                 onChange={handleChange}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="role"
// //                 className="block text-sm font-medium text-gray-700"
// //               >
// //                 Role
// //               </label>
// //               <select
// //                 id="role"
// //                 name="role"
// //                 value={formData.role}
// //                 onChange={handleChange}
// //                 className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
// //               >
// //                 <option value="STUDENT">Student</option>
// //                 <option value="TUTOR">Tutor</option>
// //                 <option value="ADMIN">Admin</option>
// //               </select>
// //             </div>

// //             {formData.role === "STUDENT" && (
// //               <>
// //                 <div>
// //                   <label
// //                     htmlFor="universityId"
// //                     className="block text-sm font-medium text-gray-700"
// //                   >
// //                     University
// //                   </label>
// //                   <input
// //                     id="universityId"
// //                     name="universityId"
// //                     type="number"
// //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                     placeholder="University ID"
// //                     value={formData.universityId}
// //                     onChange={handleChange}
// //                   />
// //                 </div>

// //                 <div>
// //                   <label
// //                     htmlFor="departmentId"
// //                     className="block text-sm font-medium text-gray-700"
// //                   >
// //                     Department
// //                   </label>
// //                   <input
// //                     id="departmentId"
// //                     name="departmentId"
// //                     type="number"
// //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                     placeholder="Department ID"
// //                     value={formData.departmentId}
// //                     onChange={handleChange}
// //                   />
// //                 </div>

// //                 <div>
// //                   <label
// //                     htmlFor="degreeId"
// //                     className="block text-sm font-medium text-gray-700"
// //                   >
// //                     Degree
// //                   </label>
// //                   <input
// //                     id="degreeId"
// //                     name="degreeId"
// //                     type="number"
// //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                     placeholder="Degree ID"
// //                     value={formData.degreeId}
// //                     onChange={handleChange}
// //                   />
// //                 </div>

// //                 <div>
// //                   <label
// //                     htmlFor="academicYear"
// //                     className="block text-sm font-medium text-gray-700"
// //                   >
// //                     Academic Year
// //                   </label>
// //                   <input
// //                     id="academicYear"
// //                     name="academicYear"
// //                     type="number"
// //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                     placeholder="Academic Year"
// //                     value={formData.academicYear}
// //                     onChange={handleChange}
// //                   />
// //                 </div>
// //               </>
// //             )}

// //             {formData.role === "TUTOR" && (
// //               <>
// //                 <div>
// //                   <label
// //                     htmlFor="qualifications"
// //                     className="block text-sm font-medium text-gray-700"
// //                   >
// //                     Qualifications
// //                   </label>
// //                   <textarea
// //                     id="qualifications"
// //                     name="qualifications"
// //                     rows="3"
// //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                     placeholder="Your qualifications"
// //                     value={formData.qualifications}
// //                     onChange={handleChange}
// //                   />
// //                 </div>

// //                 <div>
// //                   <label
// //                     htmlFor="expertiseSubjects"
// //                     className="block text-sm font-medium text-gray-700"
// //                   >
// //                     Expertise Subjects
// //                   </label>
// //                   <textarea
// //                     id="expertiseSubjects"
// //                     name="expertiseSubjects"
// //                     rows="3"
// //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// //                     placeholder="Subjects you specialize in"
// //                     value={formData.expertiseSubjects}
// //                     onChange={handleChange}
// //                   />
// //                 </div>
// //               </>
// //             )}
// //           </div>

// //           {error && <div className="text-red-600 text-sm">{error}</div>}

// //           <div>
// //             <button
// //               type="submit"
// //               disabled={loading}
// //               className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
// //             >
// //               {loading ? "Creating Account..." : "Create Account"}
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Register;

// // src/pages/Register.js
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import authService from "../services/authService";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     role: "STUDENT", // Fixed to STUDENT
//     universityId: "",
//     departmentId: "",
//     degreeId: "",
//     academicYear: "",
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     if (formData.password !== formData.confirmPassword) {
//       setError("Passwords do not match");
//       setLoading(false);
//       return;
//     }

//     try {
//       const { confirmPassword, ...registerData } = formData;
//       await authService.register(registerData);
//       setSuccess(true);
//       setTimeout(() => {
//         navigate("/login");
//       }, 2000);
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Registration failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (success) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
//           <div className="text-center">
//             <svg
//               className="mx-auto h-12 w-12 text-green-500"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M5 13l4 4L19 7"
//               />
//             </svg>
//             <h2 className="mt-4 text-xl font-semibold text-gray-900">
//               Registration Successful!
//             </h2>
//             <p className="mt-2 text-sm text-gray-600">
//               You will be redirected to the login page.
//             </p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div className="bg-white p-8 rounded-xl shadow-lg">
//           <div className="text-center">
//             <h1 className="text-3xl font-bold text-blue-600 mb-2">SLuni</h1>
//             <h2 className="text-xl text-gray-600">
//               Create your student account
//             </h2>
//           </div>

//           <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//             <div className="space-y-4">
//               <div>
//                 <label
//                   htmlFor="fullName"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Full Name
//                 </label>
//                 <input
//                   id="fullName"
//                   name="fullName"
//                   type="text"
//                   required
//                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                   placeholder="Full Name"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="email"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Email Address
//                 </label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                   placeholder="Email Address"
//                   value={formData.email}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="password"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Password
//                 </label>
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   autoComplete="new-password"
//                   required
//                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                   placeholder="Password"
//                   value={formData.password}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="confirmPassword"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Confirm Password
//                 </label>
//                 <input
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   type="password"
//                   autoComplete="new-password"
//                   required
//                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                   placeholder="Confirm Password"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="universityId"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   University
//                 </label>
//                 <input
//                   id="universityId"
//                   name="universityId"
//                   type="number"
//                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                   placeholder="University ID"
//                   value={formData.universityId}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="departmentId"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Department
//                 </label>
//                 <input
//                   id="departmentId"
//                   name="departmentId"
//                   type="number"
//                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                   placeholder="Department ID"
//                   value={formData.departmentId}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="degreeId"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Degree
//                 </label>
//                 <input
//                   id="degreeId"
//                   name="degreeId"
//                   type="number"
//                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                   placeholder="Degree ID"
//                   value={formData.degreeId}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="academicYear"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Academic Year
//                 </label>
//                 <input
//                   id="academicYear"
//                   name="academicYear"
//                   type="number"
//                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                   placeholder="Academic Year"
//                   value={formData.academicYear}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             {error && (
//               <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm">
//                 {error}
//               </div>
//             )}

//             <div>
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition duration-150 ease-in-out"
//               >
//                 {loading ? "Creating Account..." : "Create Account"}
//               </button>
//             </div>

//             <div className="text-center mt-4">
//               <p className="text-sm text-gray-600">
//                 Already have an account?{" "}
//                 <Link
//                   to="/login"
//                   className="font-medium text-blue-600 hover:text-blue-500"
//                 >
//                   Sign in
//                 </Link>
//               </p>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;

// src/pages/Register.js
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";
import studentService from "../services/studentService";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "STUDENT",
    universityId: "",
    departmentId: "",
    degreeId: "",
    academicYear: "",
  });

  const [universities, setUniversities] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [academicYears] = useState([1, 2, 3, 4, 5]);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  // Fetch universities on component mount
  useEffect(() => {
    fetchUniversities();
  }, []);

  // Fetch departments when university changes
  useEffect(() => {
    if (formData.universityId) {
      fetchDepartments(formData.universityId);
    } else {
      setDepartments([]);
    }
    // Reset dependent fields
    setFormData((prev) => ({
      ...prev,
      departmentId: "",
      degreeId: "",
    }));
  }, [formData.universityId]);

  // Fetch degrees when department changes
  useEffect(() => {
    if (formData.departmentId) {
      fetchDegrees(formData.departmentId);
    } else {
      setDegrees([]);
    }
    // Reset degree field
    setFormData((prev) => ({
      ...prev,
      degreeId: "",
    }));
  }, [formData.departmentId]);

  const fetchUniversities = async () => {
    try {
      const data = await studentService.getAllUniversities();
      setUniversities(data);
    } catch (err) {
      console.error("Failed to fetch universities:", err);
    }
  };

  const fetchDepartments = async (universityId) => {
    try {
      const data = await studentService.getDepartmentsByUniversity(
        universityId
      );
      setDepartments(data);
    } catch (err) {
      console.error("Failed to fetch departments:", err);
    }
  };

  const fetchDegrees = async (departmentId) => {
    try {
      const data = await studentService.getDegreesByDepartment(departmentId);
      setDegrees(data);
    } catch (err) {
      console.error("Failed to fetch degrees:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const { confirmPassword, ...registerData } = formData;
      await authService.register(registerData);
      setSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
          <div className="text-center">
            <svg
              className="mx-auto h-12 w-12 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <h2 className="mt-4 text-xl font-semibold text-gray-900">
              Registration Successful!
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              You will be redirected to the login page.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-blue-600 mb-2">SLuni</h1>
            <h2 className="text-xl text-gray-600">
              Create your student account
            </h2>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </div>

              {/* University Dropdown */}
              <div>
                <label
                  htmlFor="universityId"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  University
                </label>
                <select
                  id="universityId"
                  name="universityId"
                  value={formData.universityId}
                  onChange={handleChange}
                  required
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                >
                  <option value="">Select University</option>
                  {universities.map((university) => (
                    <option key={university.id} value={university.id}>
                      {university.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Department Dropdown */}
              <div>
                <label
                  htmlFor="departmentId"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Department
                </label>
                <select
                  id="departmentId"
                  name="departmentId"
                  value={formData.departmentId}
                  onChange={handleChange}
                  required
                  disabled={!formData.universityId}
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm disabled:bg-gray-100"
                >
                  <option value="">Select Department</option>
                  {departments.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Degree Dropdown */}
              <div>
                <label
                  htmlFor="degreeId"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Degree
                </label>
                <select
                  id="degreeId"
                  name="degreeId"
                  value={formData.degreeId}
                  onChange={handleChange}
                  required
                  disabled={!formData.departmentId}
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm disabled:bg-gray-100"
                >
                  <option value="">Select Degree</option>
                  {degrees.map((degree) => (
                    <option key={degree.id} value={degree.id}>
                      {degree.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Academic Year Dropdown */}
              <div>
                <label
                  htmlFor="academicYear"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Academic Year
                </label>
                <select
                  id="academicYear"
                  name="academicYear"
                  value={formData.academicYear}
                  onChange={handleChange}
                  required
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                >
                  <option value="">Select Academic Year</option>
                  {academicYears.map((year) => (
                    <option key={year} value={year}>
                      {year}
                      {year === 1
                        ? "st"
                        : year === 2
                        ? "nd"
                        : year === 3
                        ? "rd"
                        : "th"}{" "}
                      Year
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm">
                {error}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition duration-150 ease-in-out"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </div>

            <div className="text-center mt-4">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
