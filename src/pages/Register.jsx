// // // // // import React, { useState } from "react";
// // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // import { authService } from "../services/authService";

// // // // // const Register = () => {
// // // // //   const [formData, setFormData] = useState({
// // // // //     fullName: "",
// // // // //     email: "",
// // // // //     password: "",
// // // // //     confirmPassword: "",
// // // // //     role: "STUDENT",
// // // // //     universityId: "",
// // // // //     departmentId: "",
// // // // //     degreeId: "",
// // // // //     academicYear: "",
// // // // //     qualifications: "",
// // // // //     expertiseSubjects: "",
// // // // //   });
// // // // //   const [error, setError] = useState("");
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [success, setSuccess] = useState(false);

// // // // //   const navigate = useNavigate();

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

// // // // //     if (formData.password !== formData.confirmPassword) {
// // // // //       setError("Passwords do not match");
// // // // //       setLoading(false);
// // // // //       return;
// // // // //     }

// // // // //     try {
// // // // //       const { confirmPassword, ...registerData } = formData;

// // // // //       // Only include tutor-specific fields if role is TUTOR
// // // // //       if (registerData.role !== "TUTOR") {
// // // // //         delete registerData.qualifications;
// // // // //         delete registerData.expertiseSubjects;
// // // // //       }

// // // // //       // Only include student-specific fields if role is STUDENT
// // // // //       if (registerData.role !== "STUDENT") {
// // // // //         delete registerData.universityId;
// // // // //         delete registerData.departmentId;
// // // // //         delete registerData.degreeId;
// // // // //         delete registerData.academicYear;
// // // // //       }

// // // // //       await authService.register(registerData);
// // // // //       setSuccess(true);
// // // // //       setTimeout(() => {
// // // // //         navigate("/login");
// // // // //       }, 2000);
// // // // //     } catch (err) {
// // // // //       setError(
// // // // //         err.response?.data?.message || "Registration failed. Please try again."
// // // // //       );
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   if (success) {
// // // // //     return (
// // // // //       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// // // // //         <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
// // // // //           <div className="text-center">
// // // // //             <svg
// // // // //               className="mx-auto h-12 w-12 text-green-500"
// // // // //               fill="none"
// // // // //               viewBox="0 0 24 24"
// // // // //               stroke="currentColor"
// // // // //             >
// // // // //               <path
// // // // //                 strokeLinecap="round"
// // // // //                 strokeLinejoin="round"
// // // // //                 strokeWidth="2"
// // // // //                 d="M5 13l4 4L19 7"
// // // // //               />
// // // // //             </svg>
// // // // //             <h2 className="mt-4 text-xl font-semibold text-gray-900">
// // // // //               Registration Successful!
// // // // //             </h2>
// // // // //             <p className="mt-2 text-sm text-gray-600">
// // // // //               You will be redirected to the login page.
// // // // //             </p>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   return (
// // // // //     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// // // // //       <div className="max-w-md w-full space-y-8">
// // // // //         <div>
// // // // //           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
// // // // //             Create your account
// // // // //           </h2>
// // // // //           <p className="mt-2 text-center text-sm text-gray-600">
// // // // //             Or{" "}
// // // // //             <Link
// // // // //               to="/login"
// // // // //               className="font-medium text-blue-600 hover:text-blue-500"
// // // // //             >
// // // // //               sign in to your existing account
// // // // //             </Link>
// // // // //           </p>
// // // // //         </div>
// // // // //         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
// // // // //           <div className="space-y-4">
// // // // //             <div>
// // // // //               <label
// // // // //                 htmlFor="fullName"
// // // // //                 className="block text-sm font-medium text-gray-700"
// // // // //               >
// // // // //                 Full Name
// // // // //               </label>
// // // // //               <input
// // // // //                 id="fullName"
// // // // //                 name="fullName"
// // // // //                 type="text"
// // // // //                 required
// // // // //                 className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                 placeholder="Full Name"
// // // // //                 value={formData.fullName}
// // // // //                 onChange={handleChange}
// // // // //               />
// // // // //             </div>

// // // // //             <div>
// // // // //               <label
// // // // //                 htmlFor="email"
// // // // //                 className="block text-sm font-medium text-gray-700"
// // // // //               >
// // // // //                 Email Address
// // // // //               </label>
// // // // //               <input
// // // // //                 id="email"
// // // // //                 name="email"
// // // // //                 type="email"
// // // // //                 autoComplete="email"
// // // // //                 required
// // // // //                 className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                 placeholder="Email Address"
// // // // //                 value={formData.email}
// // // // //                 onChange={handleChange}
// // // // //               />
// // // // //             </div>

// // // // //             <div>
// // // // //               <label
// // // // //                 htmlFor="password"
// // // // //                 className="block text-sm font-medium text-gray-700"
// // // // //               >
// // // // //                 Password
// // // // //               </label>
// // // // //               <input
// // // // //                 id="password"
// // // // //                 name="password"
// // // // //                 type="password"
// // // // //                 autoComplete="new-password"
// // // // //                 required
// // // // //                 className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                 placeholder="Password"
// // // // //                 value={formData.password}
// // // // //                 onChange={handleChange}
// // // // //               />
// // // // //             </div>

// // // // //             <div>
// // // // //               <label
// // // // //                 htmlFor="confirmPassword"
// // // // //                 className="block text-sm font-medium text-gray-700"
// // // // //               >
// // // // //                 Confirm Password
// // // // //               </label>
// // // // //               <input
// // // // //                 id="confirmPassword"
// // // // //                 name="confirmPassword"
// // // // //                 type="password"
// // // // //                 autoComplete="new-password"
// // // // //                 required
// // // // //                 className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                 placeholder="Confirm Password"
// // // // //                 value={formData.confirmPassword}
// // // // //                 onChange={handleChange}
// // // // //               />
// // // // //             </div>

// // // // //             <div>
// // // // //               <label
// // // // //                 htmlFor="role"
// // // // //                 className="block text-sm font-medium text-gray-700"
// // // // //               >
// // // // //                 Role
// // // // //               </label>
// // // // //               <select
// // // // //                 id="role"
// // // // //                 name="role"
// // // // //                 value={formData.role}
// // // // //                 onChange={handleChange}
// // // // //                 className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
// // // // //               >
// // // // //                 <option value="STUDENT">Student</option>
// // // // //                 <option value="TUTOR">Tutor</option>
// // // // //                 <option value="ADMIN">Admin</option>
// // // // //               </select>
// // // // //             </div>

// // // // //             {formData.role === "STUDENT" && (
// // // // //               <>
// // // // //                 <div>
// // // // //                   <label
// // // // //                     htmlFor="universityId"
// // // // //                     className="block text-sm font-medium text-gray-700"
// // // // //                   >
// // // // //                     University
// // // // //                   </label>
// // // // //                   <input
// // // // //                     id="universityId"
// // // // //                     name="universityId"
// // // // //                     type="number"
// // // // //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                     placeholder="University ID"
// // // // //                     value={formData.universityId}
// // // // //                     onChange={handleChange}
// // // // //                   />
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <label
// // // // //                     htmlFor="departmentId"
// // // // //                     className="block text-sm font-medium text-gray-700"
// // // // //                   >
// // // // //                     Department
// // // // //                   </label>
// // // // //                   <input
// // // // //                     id="departmentId"
// // // // //                     name="departmentId"
// // // // //                     type="number"
// // // // //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                     placeholder="Department ID"
// // // // //                     value={formData.departmentId}
// // // // //                     onChange={handleChange}
// // // // //                   />
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <label
// // // // //                     htmlFor="degreeId"
// // // // //                     className="block text-sm font-medium text-gray-700"
// // // // //                   >
// // // // //                     Degree
// // // // //                   </label>
// // // // //                   <input
// // // // //                     id="degreeId"
// // // // //                     name="degreeId"
// // // // //                     type="number"
// // // // //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                     placeholder="Degree ID"
// // // // //                     value={formData.degreeId}
// // // // //                     onChange={handleChange}
// // // // //                   />
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <label
// // // // //                     htmlFor="academicYear"
// // // // //                     className="block text-sm font-medium text-gray-700"
// // // // //                   >
// // // // //                     Academic Year
// // // // //                   </label>
// // // // //                   <input
// // // // //                     id="academicYear"
// // // // //                     name="academicYear"
// // // // //                     type="number"
// // // // //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                     placeholder="Academic Year"
// // // // //                     value={formData.academicYear}
// // // // //                     onChange={handleChange}
// // // // //                   />
// // // // //                 </div>
// // // // //               </>
// // // // //             )}

// // // // //             {formData.role === "TUTOR" && (
// // // // //               <>
// // // // //                 <div>
// // // // //                   <label
// // // // //                     htmlFor="qualifications"
// // // // //                     className="block text-sm font-medium text-gray-700"
// // // // //                   >
// // // // //                     Qualifications
// // // // //                   </label>
// // // // //                   <textarea
// // // // //                     id="qualifications"
// // // // //                     name="qualifications"
// // // // //                     rows="3"
// // // // //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                     placeholder="Your qualifications"
// // // // //                     value={formData.qualifications}
// // // // //                     onChange={handleChange}
// // // // //                   />
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <label
// // // // //                     htmlFor="expertiseSubjects"
// // // // //                     className="block text-sm font-medium text-gray-700"
// // // // //                   >
// // // // //                     Expertise Subjects
// // // // //                   </label>
// // // // //                   <textarea
// // // // //                     id="expertiseSubjects"
// // // // //                     name="expertiseSubjects"
// // // // //                     rows="3"
// // // // //                     className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // // //                     placeholder="Subjects you specialize in"
// // // // //                     value={formData.expertiseSubjects}
// // // // //                     onChange={handleChange}
// // // // //                   />
// // // // //                 </div>
// // // // //               </>
// // // // //             )}
// // // // //           </div>

// // // // //           {error && <div className="text-red-600 text-sm">{error}</div>}

// // // // //           <div>
// // // // //             <button
// // // // //               type="submit"
// // // // //               disabled={loading}
// // // // //               className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
// // // // //             >
// // // // //               {loading ? "Creating Account..." : "Create Account"}
// // // // //             </button>
// // // // //           </div>
// // // // //         </form>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Register;

// // // // // src/pages/Register.js
// // // // import React, { useState } from "react";
// // // // import { Link, useNavigate } from "react-router-dom";
// // // // import authService from "../services/authService";

// // // // const Register = () => {
// // // //   const [formData, setFormData] = useState({
// // // //     fullName: "",
// // // //     email: "",
// // // //     password: "",
// // // //     confirmPassword: "",
// // // //     role: "STUDENT", // Fixed to STUDENT
// // // //     universityId: "",
// // // //     departmentId: "",
// // // //     degreeId: "",
// // // //     academicYear: "",
// // // //   });
// // // //   const [error, setError] = useState("");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [success, setSuccess] = useState(false);
// // // //   const navigate = useNavigate();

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

// // // //     if (formData.password !== formData.confirmPassword) {
// // // //       setError("Passwords do not match");
// // // //       setLoading(false);
// // // //       return;
// // // //     }

// // // //     try {
// // // //       const { confirmPassword, ...registerData } = formData;
// // // //       await authService.register(registerData);
// // // //       setSuccess(true);
// // // //       setTimeout(() => {
// // // //         navigate("/login");
// // // //       }, 2000);
// // // //     } catch (err) {
// // // //       setError(
// // // //         err.response?.data?.message || "Registration failed. Please try again."
// // // //       );
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   if (success) {
// // // //     return (
// // // //       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// // // //         <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
// // // //           <div className="text-center">
// // // //             <svg
// // // //               className="mx-auto h-12 w-12 text-green-500"
// // // //               fill="none"
// // // //               viewBox="0 0 24 24"
// // // //               stroke="currentColor"
// // // //             >
// // // //               <path
// // // //                 strokeLinecap="round"
// // // //                 strokeLinejoin="round"
// // // //                 strokeWidth="2"
// // // //                 d="M5 13l4 4L19 7"
// // // //               />
// // // //             </svg>
// // // //             <h2 className="mt-4 text-xl font-semibold text-gray-900">
// // // //               Registration Successful!
// // // //             </h2>
// // // //             <p className="mt-2 text-sm text-gray-600">
// // // //               You will be redirected to the login page.
// // // //             </p>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
// // // //       <div className="max-w-md w-full space-y-8">
// // // //         <div className="bg-white p-8 rounded-xl shadow-lg">
// // // //           <div className="text-center">
// // // //             <h1 className="text-3xl font-bold text-blue-600 mb-2">SLuni</h1>
// // // //             <h2 className="text-xl text-gray-600">
// // // //               Create your student account
// // // //             </h2>
// // // //           </div>

// // // //           <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
// // // //             <div className="space-y-4">
// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="fullName"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   Full Name
// // // //                 </label>
// // // //                 <input
// // // //                   id="fullName"
// // // //                   name="fullName"
// // // //                   type="text"
// // // //                   required
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Full Name"
// // // //                   value={formData.fullName}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="email"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   Email Address
// // // //                 </label>
// // // //                 <input
// // // //                   id="email"
// // // //                   name="email"
// // // //                   type="email"
// // // //                   autoComplete="email"
// // // //                   required
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Email Address"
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
// // // //                   autoComplete="new-password"
// // // //                   required
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Password"
// // // //                   value={formData.password}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="confirmPassword"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   Confirm Password
// // // //                 </label>
// // // //                 <input
// // // //                   id="confirmPassword"
// // // //                   name="confirmPassword"
// // // //                   type="password"
// // // //                   autoComplete="new-password"
// // // //                   required
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Confirm Password"
// // // //                   value={formData.confirmPassword}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="universityId"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   University
// // // //                 </label>
// // // //                 <input
// // // //                   id="universityId"
// // // //                   name="universityId"
// // // //                   type="number"
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="University ID"
// // // //                   value={formData.universityId}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="departmentId"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   Department
// // // //                 </label>
// // // //                 <input
// // // //                   id="departmentId"
// // // //                   name="departmentId"
// // // //                   type="number"
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Department ID"
// // // //                   value={formData.departmentId}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="degreeId"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   Degree
// // // //                 </label>
// // // //                 <input
// // // //                   id="degreeId"
// // // //                   name="degreeId"
// // // //                   type="number"
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Degree ID"
// // // //                   value={formData.degreeId}
// // // //                   onChange={handleChange}
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label
// // // //                   htmlFor="academicYear"
// // // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // // //                 >
// // // //                   Academic Year
// // // //                 </label>
// // // //                 <input
// // // //                   id="academicYear"
// // // //                   name="academicYear"
// // // //                   type="number"
// // // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // // //                   placeholder="Academic Year"
// // // //                   value={formData.academicYear}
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
// // // //                 {loading ? "Creating Account..." : "Create Account"}
// // // //               </button>
// // // //             </div>

// // // //             <div className="text-center mt-4">
// // // //               <p className="text-sm text-gray-600">
// // // //                 Already have an account?{" "}
// // // //                 <Link
// // // //                   to="/login"
// // // //                   className="font-medium text-blue-600 hover:text-blue-500"
// // // //                 >
// // // //                   Sign in
// // // //                 </Link>
// // // //               </p>
// // // //             </div>
// // // //           </form>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Register;

// // // // src/pages/Register.js
// // // import React, { useState, useEffect } from "react";
// // // import { Link, useNavigate } from "react-router-dom";
// // // import authService from "../services/authService";
// // // import studentService from "../services/studentService";

// // // const Register = () => {
// // //   const [formData, setFormData] = useState({
// // //     fullName: "",
// // //     email: "",
// // //     password: "",
// // //     confirmPassword: "",
// // //     role: "STUDENT",
// // //     universityId: "",
// // //     departmentId: "",
// // //     degreeId: "",
// // //     academicYear: "",
// // //   });

// // //   const [universities, setUniversities] = useState([]);
// // //   const [departments, setDepartments] = useState([]);
// // //   const [degrees, setDegrees] = useState([]);
// // //   const [academicYears] = useState([1, 2, 3, 4, 5]);

// // //   const [error, setError] = useState("");
// // //   const [loading, setLoading] = useState(false);
// // //   const [success, setSuccess] = useState(false);
// // //   const navigate = useNavigate();

// // //   // Fetch universities on component mount
// // //   useEffect(() => {
// // //     fetchUniversities();
// // //   }, []);

// // //   // Fetch departments when university changes
// // //   useEffect(() => {
// // //     if (formData.universityId) {
// // //       fetchDepartments(formData.universityId);
// // //     } else {
// // //       setDepartments([]);
// // //     }
// // //     // Reset dependent fields
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       departmentId: "",
// // //       degreeId: "",
// // //     }));
// // //   }, [formData.universityId]);

// // //   // Fetch degrees when department changes
// // //   useEffect(() => {
// // //     if (formData.departmentId) {
// // //       fetchDegrees(formData.departmentId);
// // //     } else {
// // //       setDegrees([]);
// // //     }
// // //     // Reset degree field
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       degreeId: "",
// // //     }));
// // //   }, [formData.departmentId]);

// // //   const fetchUniversities = async () => {
// // //     try {
// // //       const data = await studentService.getAllUniversities();
// // //       setUniversities(data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch universities:", err);
// // //     }
// // //   };

// // //   const fetchDepartments = async (universityId) => {
// // //     try {
// // //       const data = await studentService.getDepartmentsByUniversity(
// // //         universityId
// // //       );
// // //       setDepartments(data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch departments:", err);
// // //     }
// // //   };

// // //   const fetchDegrees = async (departmentId) => {
// // //     try {
// // //       const data = await studentService.getDegreesByDepartment(departmentId);
// // //       setDegrees(data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch degrees:", err);
// // //     }
// // //   };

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

// // //     if (formData.password !== formData.confirmPassword) {
// // //       setError("Passwords do not match");
// // //       setLoading(false);
// // //       return;
// // //     }

// // //     try {
// // //       const { confirmPassword, ...registerData } = formData;
// // //       await authService.register(registerData);
// // //       setSuccess(true);
// // //       setTimeout(() => {
// // //         navigate("/login");
// // //       }, 2000);
// // //     } catch (err) {
// // //       setError(
// // //         err.response?.data?.message || "Registration failed. Please try again."
// // //       );
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   if (success) {
// // //     return (
// // //       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
// // //         <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
// // //           <div className="text-center">
// // //             <svg
// // //               className="mx-auto h-12 w-12 text-green-500"
// // //               fill="none"
// // //               viewBox="0 0 24 24"
// // //               stroke="currentColor"
// // //             >
// // //               <path
// // //                 strokeLinecap="round"
// // //                 strokeLinejoin="round"
// // //                 strokeWidth="2"
// // //                 d="M5 13l4 4L19 7"
// // //               />
// // //             </svg>
// // //             <h2 className="mt-4 text-xl font-semibold text-gray-900">
// // //               Registration Successful!
// // //             </h2>
// // //             <p className="mt-2 text-sm text-gray-600">
// // //               You will be redirected to the login page.
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
// // //       <div className="max-w-md w-full space-y-8">
// // //         <div className="bg-white p-8 rounded-xl shadow-lg">
// // //           <div className="text-center">
// // //             <h1 className="text-3xl font-bold text-blue-600 mb-2">SLuni</h1>
// // //             <h2 className="text-xl text-gray-600">
// // //               Create your student account
// // //             </h2>
// // //           </div>
// // //           <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
// // //             <div className="space-y-4">
// // //               <div>
// // //                 <label
// // //                   htmlFor="fullName"
// // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // //                 >
// // //                   Full Name
// // //                 </label>
// // //                 <input
// // //                   id="fullName"
// // //                   name="fullName"
// // //                   type="text"
// // //                   required
// // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // //                   placeholder="Full Name"
// // //                   value={formData.fullName}
// // //                   onChange={handleChange}
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label
// // //                   htmlFor="email"
// // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // //                 >
// // //                   Email Address
// // //                 </label>
// // //                 <input
// // //                   id="email"
// // //                   name="email"
// // //                   type="email"
// // //                   autoComplete="email"
// // //                   required
// // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // //                   placeholder="Email Address"
// // //                   value={formData.email}
// // //                   onChange={handleChange}
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label
// // //                   htmlFor="password"
// // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // //                 >
// // //                   Password
// // //                 </label>
// // //                 <input
// // //                   id="password"
// // //                   name="password"
// // //                   type="password"
// // //                   autoComplete="new-password"
// // //                   required
// // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // //                   placeholder="Password"
// // //                   value={formData.password}
// // //                   onChange={handleChange}
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label
// // //                   htmlFor="confirmPassword"
// // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // //                 >
// // //                   Confirm Password
// // //                 </label>
// // //                 <input
// // //                   id="confirmPassword"
// // //                   name="confirmPassword"
// // //                   type="password"
// // //                   autoComplete="new-password"
// // //                   required
// // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // //                   placeholder="Confirm Password"
// // //                   value={formData.confirmPassword}
// // //                   onChange={handleChange}
// // //                 />
// // //               </div>

// // //               {/* University Dropdown */}
// // //               <div>
// // //                 <label
// // //                   htmlFor="universityId"
// // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // //                 >
// // //                   University
// // //                 </label>
// // //                 <select
// // //                   id="universityId"
// // //                   name="universityId"
// // //                   value={formData.universityId}
// // //                   onChange={handleChange}
// // //                   required
// // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // //                 >
// // //                   <option value="">Select University</option>
// // //                   {universities.map((university) => (
// // //                     <option key={university.id} value={university.id}>
// // //                       {university.name}
// // //                     </option>
// // //                   ))}
// // //                 </select>
// // //               </div>

// // //               {/* Department Dropdown */}
// // //               <div>
// // //                 <label
// // //                   htmlFor="departmentId"
// // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // //                 >
// // //                   Department
// // //                 </label>
// // //                 <select
// // //                   id="departmentId"
// // //                   name="departmentId"
// // //                   value={formData.departmentId}
// // //                   onChange={handleChange}
// // //                   required
// // //                   disabled={!formData.universityId}
// // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm disabled:bg-gray-100"
// // //                 >
// // //                   <option value="">Select Department</option>
// // //                   {departments.map((department) => (
// // //                     <option key={department.id} value={department.id}>
// // //                       {department.name}
// // //                     </option>
// // //                   ))}
// // //                 </select>
// // //               </div>

// // //               {/* Degree Dropdown */}
// // //               <div>
// // //                 <label
// // //                   htmlFor="degreeId"
// // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // //                 >
// // //                   Degree
// // //                 </label>
// // //                 <select
// // //                   id="degreeId"
// // //                   name="degreeId"
// // //                   value={formData.degreeId}
// // //                   onChange={handleChange}
// // //                   required
// // //                   disabled={!formData.departmentId}
// // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm disabled:bg-gray-100"
// // //                 >
// // //                   <option value="">Select Degree</option>
// // //                   {degrees.map((degree) => (
// // //                     <option key={degree.id} value={degree.id}>
// // //                       {degree.name}
// // //                     </option>
// // //                   ))}
// // //                 </select>
// // //               </div>

// // //               {/* Academic Year Dropdown */}
// // //               <div>
// // //                 <label
// // //                   htmlFor="academicYear"
// // //                   className="block text-sm font-medium text-gray-700 mb-1"
// // //                 >
// // //                   Academic Year
// // //                 </label>
// // //                 <select
// // //                   id="academicYear"
// // //                   name="academicYear"
// // //                   value={formData.academicYear}
// // //                   onChange={handleChange}
// // //                   required
// // //                   className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
// // //                 >
// // //                   <option value="">Select Academic Year</option>
// // //                   {academicYears.map((year) => (
// // //                     <option key={year} value={year}>
// // //                       {year}
// // //                       {year === 1
// // //                         ? "st"
// // //                         : year === 2
// // //                         ? "nd"
// // //                         : year === 3
// // //                         ? "rd"
// // //                         : "th"}{" "}
// // //                       Year
// // //                     </option>
// // //                   ))}
// // //                 </select>
// // //               </div>
// // //             </div>

// // //             {error && (
// // //               <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm">
// // //                 {error}
// // //               </div>
// // //             )}

// // //             <div>
// // //               <button
// // //                 type="submit"
// // //                 disabled={loading}
// // //                 className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition duration-150 ease-in-out"
// // //               >
// // //                 {loading ? "Creating Account..." : "Create Account"}
// // //               </button>
// // //             </div>

// // //             <div className="text-center mt-4">
// // //               <p className="text-sm text-gray-600">
// // //                 Already have an account?{" "}
// // //                 <Link
// // //                   to="/login"
// // //                   className="font-medium text-blue-600 hover:text-blue-500"
// // //                 >
// // //                   Sign in
// // //                 </Link>
// // //               </p>
// // //             </div>
// // //           </form>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Register;

// // import React, { useState, useEffect } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import authService from "../services/authService";
// // import studentService from "../services/studentService";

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
// //   });

// //   const [universities, setUniversities] = useState([]);
// //   const [departments, setDepartments] = useState([]);
// //   const [degrees, setDegrees] = useState([]);
// //   const [academicYears] = useState([1, 2, 3, 4, 5]);

// //   const [error, setError] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [success, setSuccess] = useState(false);
// //   const navigate = useNavigate();

// //   // Fetch universities on component mount
// //   useEffect(() => {
// //     fetchUniversities();
// //   }, []);

// //   // Fetch departments when university changes
// //   useEffect(() => {
// //     if (formData.universityId) {
// //       fetchDepartments(formData.universityId);
// //     } else {
// //       setDepartments([]);
// //     }
// //     // Reset dependent fields
// //     setFormData((prev) => ({
// //       ...prev,
// //       departmentId: "",
// //       degreeId: "",
// //     }));
// //   }, [formData.universityId]);

// //   // Fetch degrees when department changes
// //   useEffect(() => {
// //     if (formData.departmentId) {
// //       fetchDegrees(formData.departmentId);
// //     } else {
// //       setDegrees([]);
// //     }
// //     // Reset degree field
// //     setFormData((prev) => ({
// //       ...prev,
// //       degreeId: "",
// //     }));
// //   }, [formData.departmentId]);

// //   const fetchUniversities = async () => {
// //     try {
// //       const data = await studentService.getAllUniversities();
// //       setUniversities(data);
// //     } catch (err) {
// //       console.error("Failed to fetch universities:", err);
// //     }
// //   };

// //   const fetchDepartments = async (universityId) => {
// //     try {
// //       const data =
// //         await studentService.getDepartmentsByUniversity(universityId);
// //       setDepartments(data);
// //     } catch (err) {
// //       console.error("Failed to fetch departments:", err);
// //     }
// //   };

// //   const fetchDegrees = async (departmentId) => {
// //     try {
// //       const data = await studentService.getDegreesByDepartment(departmentId);
// //       setDegrees(data);
// //     } catch (err) {
// //       console.error("Failed to fetch degrees:", err);
// //     }
// //   };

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
// //       await authService.register(registerData);
// //       setSuccess(true);
// //       setTimeout(() => {
// //         navigate("/login");
// //       }, 2000);
// //     } catch (err) {
// //       setError(
// //         err.response?.data?.message || "Registration failed. Please try again.",
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (success) {
// //     return (
// //       <div
// //         className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
// //                   dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 flex items-center justify-center py-12 px-4"
// //       >
// //         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 max-w-md w-full text-center border border-gray-200/50 dark:border-gray-700/50">
// //           <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
// //             <svg
// //               className="h-12 w-12 text-green-600 dark:text-green-400"
// //               fill="none"
// //               viewBox="0 0 24 24"
// //               stroke="currentColor"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeWidth={2}
// //                 d="M5 13l4 4L19 7"
// //               />
// //             </svg>
// //           </div>
// //           <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
// //             Registration Successful!
// //           </h2>
// //           <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
// //             You will be redirected to the login page.
// //           </p>
// //           <div>
// //             <button
// //               onClick={() => navigate("/login")}
// //               className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
// //                        text-white font-bold py-3 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
// //             >
// //               Go to Login
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div
// //       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
// //                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
// //     >
// //       <div className="max-w-md w-full">
// //         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
// //           <div className="text-center mb-8">
// //             <h1 className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
// //               SLuni
// //             </h1>
// //             <h2 className="text-xl text-gray-600 dark:text-gray-300">
// //               Create your student account
// //             </h2>
// //           </div>
// //           <form className="space-y-6" onSubmit={handleSubmit}>
// //             <div className="space-y-5">
// //               <div>
// //                 <label
// //                   htmlFor="fullName"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   Full Name
// //                 </label>
// //                 <input
// //                   id="fullName"
// //                   name="fullName"
// //                   type="text"
// //                   required
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                   placeholder="Full Name"
// //                   value={formData.fullName}
// //                   onChange={handleChange}
// //                 />
// //               </div>
// //               <div>
// //                 <label
// //                   htmlFor="email"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   Email Address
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
// //                   placeholder="Email Address"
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
// //                   autoComplete="new-password"
// //                   required
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                   placeholder="Password"
// //                   value={formData.password}
// //                   onChange={handleChange}
// //                 />
// //               </div>
// //               <div>
// //                 <label
// //                   htmlFor="confirmPassword"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   Confirm Password
// //                 </label>
// //                 <input
// //                   id="confirmPassword"
// //                   name="confirmPassword"
// //                   type="password"
// //                   autoComplete="new-password"
// //                   required
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                   placeholder="Confirm Password"
// //                   value={formData.confirmPassword}
// //                   onChange={handleChange}
// //                 />
// //               </div>

// //               {/* University Dropdown */}
// //               <div>
// //                 <label
// //                   htmlFor="universityId"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   University
// //                 </label>
// //                 <select
// //                   id="universityId"
// //                   name="universityId"
// //                   value={formData.universityId}
// //                   onChange={handleChange}
// //                   required
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                 >
// //                   <option value="">Select University</option>
// //                   {universities.map((university) => (
// //                     <option key={university.id} value={university.id}>
// //                       {university.name}
// //                     </option>
// //                   ))}
// //                 </select>
// //               </div>

// //               {/* Department Dropdown */}
// //               <div>
// //                 <label
// //                   htmlFor="departmentId"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   Department
// //                 </label>
// //                 <select
// //                   id="departmentId"
// //                   name="departmentId"
// //                   value={formData.departmentId}
// //                   onChange={handleChange}
// //                   required
// //                   disabled={!formData.universityId}
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base disabled:bg-gray-100"
// //                 >
// //                   <option value="">Select Department</option>
// //                   {departments.map((department) => (
// //                     <option key={department.id} value={department.id}>
// //                       {department.name}
// //                     </option>
// //                   ))}
// //                 </select>
// //               </div>

// //               {/* Degree Dropdown */}
// //               <div>
// //                 <label
// //                   htmlFor="degreeId"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   Degree
// //                 </label>
// //                 <select
// //                   id="degreeId"
// //                   name="degreeId"
// //                   value={formData.degreeId}
// //                   onChange={handleChange}
// //                   required
// //                   disabled={!formData.departmentId}
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base disabled:bg-gray-100"
// //                 >
// //                   <option value="">Select Degree</option>
// //                   {degrees.map((degree) => (
// //                     <option key={degree.id} value={degree.id}>
// //                       {degree.name}
// //                     </option>
// //                   ))}
// //                 </select>
// //               </div>

// //               {/* Academic Year Dropdown */}
// //               <div>
// //                 <label
// //                   htmlFor="academicYear"
// //                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
// //                 >
// //                   Academic Year
// //                 </label>
// //                 <select
// //                   id="academicYear"
// //                   name="academicYear"
// //                   value={formData.academicYear}
// //                   onChange={handleChange}
// //                   required
// //                   className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
// //                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
// //                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
// //                 >
// //                   <option value="">Select Academic Year</option>
// //                   {academicYears.map((year) => (
// //                     <option key={year} value={year}>
// //                       {year}
// //                       {year === 1
// //                         ? "st"
// //                         : year === 2
// //                           ? "nd"
// //                           : year === 3
// //                             ? "rd"
// //                             : "th"}{" "}
// //                       Year
// //                     </option>
// //                   ))}
// //                 </select>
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
// //                 {loading ? "Creating Account..." : "Create Account"}
// //               </button>
// //             </div>

// //             <div className="text-center mt-6">
// //               <p className="text-gray-600 dark:text-gray-400">
// //                 Already have an account?{" "}
// //                 <Link
// //                   to="/login"
// //                   className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
// //                 >
// //                   Sign in
// //                 </Link>
// //               </p>
// //             </div>
// //           </form>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Register;

// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import authService from "../services/authService";
// import studentService from "../services/studentService";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     role: "STUDENT",
//     universityId: "",
//     departmentId: "",
//     degreeId: "",
//     academicYear: "",
//   });

//   const [universities, setUniversities] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [degrees, setDegrees] = useState([]);
//   const [academicYears] = useState([1, 2, 3, 4, 5]);

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const navigate = useNavigate();

//   // Fetch universities on component mount
//   useEffect(() => {
//     fetchUniversities();
//   }, []);

//   // Fetch departments when university changes
//   useEffect(() => {
//     if (formData.universityId) {
//       fetchDepartments(formData.universityId);
//     } else {
//       setDepartments([]);
//     }
//     // Reset dependent fields
//     setFormData((prev) => ({
//       ...prev,
//       departmentId: "",
//       degreeId: "",
//     }));
//   }, [formData.universityId]);

//   // Fetch degrees when department changes
//   useEffect(() => {
//     if (formData.departmentId) {
//       fetchDegrees(formData.departmentId);
//     } else {
//       setDegrees([]);
//     }
//     // Reset degree field
//     setFormData((prev) => ({
//       ...prev,
//       degreeId: "",
//     }));
//   }, [formData.departmentId]);

//   const fetchUniversities = async () => {
//     try {
//       const data = await studentService.getAllUniversities();
//       setUniversities(data);
//     } catch (err) {
//       console.error("Failed to fetch universities:", err);
//     }
//   };

//   const fetchDepartments = async (universityId) => {
//     try {
//       const data =
//         await studentService.getDepartmentsByUniversity(universityId);
//       setDepartments(data);
//     } catch (err) {
//       console.error("Failed to fetch departments:", err);
//     }
//   };

//   const fetchDegrees = async (departmentId) => {
//     try {
//       const data = await studentService.getDegreesByDepartment(departmentId);
//       setDegrees(data);
//     } catch (err) {
//       console.error("Failed to fetch degrees:", err);
//     }
//   };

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
//         err.response?.data?.message || "Registration failed. Please try again.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (success) {
//     return (
//       <div
//         className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
//                   dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 flex items-center justify-center py-12 px-4"
//       >
//         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 max-w-md w-full text-center border border-gray-200/50 dark:border-gray-700/50">
//           <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
//             <svg
//               className="h-12 w-12 text-green-600 dark:text-green-400"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M5 13l4 4L19 7"
//               />
//             </svg>
//           </div>
//           <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
//             Registration Successful!
//           </h2>
//           <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
//             You will be redirected to the login page.
//           </p>
//           <div>
//             <button
//               onClick={() => navigate("/login")}
//               className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                        text-white font-bold py-3 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
//             >
//               Go to Login
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div
//       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
//                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12 px-4 sm:px-6 lg:px-8"
//     >
//       <div className="max-w-7xl mx-auto">
//         <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
//           <div className="text-center mb-8">
//             <h1 className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
//               SLuni
//             </h1>
//             <h2 className="text-xl text-gray-600 dark:text-gray-300">
//               Create your student account
//             </h2>
//           </div>
//           <form className="space-y-6" onSubmit={handleSubmit}>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {/* Personal Information Section */}
//               <div className="col-span-full">
//                 <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
//                   Personal Information
//                 </h3>
//               </div>

//               <div>
//                 <label
//                   htmlFor="fullName"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
//                 >
//                   Full Name
//                 </label>
//                 <input
//                   id="fullName"
//                   name="fullName"
//                   type="text"
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="Full Name"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="email"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
//                 >
//                   Email Address
//                 </label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="Email Address"
//                   value={formData.email}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="password"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
//                 >
//                   Password
//                 </label>
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   autoComplete="new-password"
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="Password"
//                   value={formData.password}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="confirmPassword"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
//                 >
//                   Confirm Password
//                 </label>
//                 <input
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   type="password"
//                   autoComplete="new-password"
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="Confirm Password"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                 />
//               </div>

//               {/* Academic Information Section */}
//               <div className="col-span-full mt-4">
//                 <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
//                   Academic Information
//                 </h3>
//               </div>

//               <div>
//                 <label
//                   htmlFor="universityId"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
//                 >
//                   University
//                 </label>
//                 <select
//                   id="universityId"
//                   name="universityId"
//                   value={formData.universityId}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                 >
//                   <option value="">Select University</option>
//                   {universities.map((university) => (
//                     <option key={university.id} value={university.id}>
//                       {university.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label
//                   htmlFor="departmentId"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
//                 >
//                   Department
//                 </label>
//                 <select
//                   id="departmentId"
//                   name="departmentId"
//                   value={formData.departmentId}
//                   onChange={handleChange}
//                   required
//                   disabled={!formData.universityId}
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100"
//                 >
//                   <option value="">Select Department</option>
//                   {departments.map((department) => (
//                     <option key={department.id} value={department.id}>
//                       {department.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label
//                   htmlFor="degreeId"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
//                 >
//                   Degree
//                 </label>
//                 <select
//                   id="degreeId"
//                   name="degreeId"
//                   value={formData.degreeId}
//                   onChange={handleChange}
//                   required
//                   disabled={!formData.departmentId}
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100"
//                 >
//                   <option value="">Select Degree</option>
//                   {degrees.map((degree) => (
//                     <option key={degree.id} value={degree.id}>
//                       {degree.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label
//                   htmlFor="academicYear"
//                   className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
//                 >
//                   Academic Year
//                 </label>
//                 <select
//                   id="academicYear"
//                   name="academicYear"
//                   value={formData.academicYear}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl
//                            bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                 >
//                   <option value="">Select Academic Year</option>
//                   {academicYears.map((year) => (
//                     <option key={year} value={year}>
//                       {year}
//                       {year === 1
//                         ? "st"
//                         : year === 2
//                           ? "nd"
//                           : year === 3
//                             ? "rd"
//                             : "th"}{" "}
//                       Year
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             {error && (
//               <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 text-red-700 dark:text-red-300 rounded-xl">
//                 {error}
//               </div>
//             )}

//             <div className="flex flex-col sm:flex-row justify-between items-center mt-8">
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full sm:w-auto px-8 py-3 border border-transparent text-lg font-bold rounded-xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
//               >
//                 {loading ? "Creating Account..." : "Create Account"}
//               </button>

//               <p className="mt-4 sm:mt-0 text-gray-600 dark:text-gray-400">
//                 Already have an account?{" "}
//                 <Link
//                   to="/login"
//                   className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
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
      const data =
        await studentService.getDepartmentsByUniversity(universityId);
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
    // Clear error when user starts typing
    if (error) setError("");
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
        err.response?.data?.message || "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                        dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 
                        flex items-center justify-center px-4 py-8"
      >
        <div
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg rounded-3xl shadow-2xl 
                        p-8 sm:p-10 max-w-md w-full text-center 
                        border border-gray-200/50 dark:border-gray-700/50"
        >
          <div
            className="mx-auto flex items-center justify-center h-20 w-20 
                          rounded-full bg-green-100 dark:bg-green-900/30 mb-6"
          >
            <svg
              className="h-12 w-12 text-green-600 dark:text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Registration Successful!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg mb-8">
            You will be redirected to the login page.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 
                     hover:from-indigo-700 hover:to-purple-700 
                     text-white font-bold py-3 px-8 rounded-xl sm:rounded-2xl 
                     shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                      dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 
                      px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg rounded-3xl shadow-2xl 
                        p-6 sm:p-8 border border-gray-200/50 dark:border-gray-700/50"
        >
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
              SLuni
            </h1>
            <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300">
              Create your student account
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Personal Information Section */}
            <div className="space-y-4">
              <h3
                className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300 
                           border-b border-gray-200 dark:border-gray-600 pb-2"
              >
                Personal Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                               text-sm sm:text-base"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
                             rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             text-sm sm:text-base transition-all duration-200"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                               text-sm sm:text-base"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
                             rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             text-sm sm:text-base transition-all duration-200"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                               text-sm sm:text-base"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
                             rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             text-sm sm:text-base transition-all duration-200"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                               text-sm sm:text-base"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
                             rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             text-sm sm:text-base transition-all duration-200"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Academic Information Section */}
            <div className="space-y-4">
              <h3
                className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300 
                           border-b border-gray-200 dark:border-gray-600 pb-2"
              >
                Academic Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label
                    htmlFor="universityId"
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                               text-sm sm:text-base"
                  >
                    University
                  </label>
                  <select
                    id="universityId"
                    name="universityId"
                    value={formData.universityId}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
                             rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             text-sm sm:text-base transition-all duration-200"
                  >
                    <option value="">Select University</option>
                    {universities.map((university) => (
                      <option key={university.id} value={university.id}>
                        {university.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="departmentId"
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                               text-sm sm:text-base"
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
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
                             rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             disabled:bg-gray-100 disabled:cursor-not-allowed 
                             text-sm sm:text-base transition-all duration-200"
                  >
                    <option value="">Select Department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.id}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="degreeId"
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                               text-sm sm:text-base"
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
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
                             rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             disabled:bg-gray-100 disabled:cursor-not-allowed 
                             text-sm sm:text-base transition-all duration-200"
                  >
                    <option value="">Select Degree</option>
                    {degrees.map((degree) => (
                      <option key={degree.id} value={degree.id}>
                        {degree.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="academicYear"
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 
                               text-sm sm:text-base"
                  >
                    Academic Year
                  </label>
                  <select
                    id="academicYear"
                    name="academicYear"
                    value={formData.academicYear}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
                             rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             text-sm sm:text-base transition-all duration-200"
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
            </div>

            {error && (
              <div
                className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 
                              p-4 text-red-700 dark:text-red-300 rounded-xl animate-pulse"
              >
                <p className="text-sm sm:text-base font-medium">{error}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3 border border-transparent text-base sm:text-lg 
                         font-bold rounded-xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 
                         hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 
                         focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 
                         transition-all duration-300 transform hover:scale-[1.02] shadow-lg 
                         disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
                    Creating Account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>

              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-indigo-600 dark:text-indigo-400 
                           hover:text-indigo-800 dark:hover:text-indigo-300 
                           transition-colors duration-200"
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
