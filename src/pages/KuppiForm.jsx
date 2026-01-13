// // // src/pages/KuppiForm.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import tutorService from "../services/tutorService";
// // import adminService from "../services/adminService";

// // const KuppiForm = () => {
// //   const { user } = useAuth();
// //   const { id } = useParams();
// //   const navigate = useNavigate();
// //   const isEditing = Boolean(id);

// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState(false);

// //   const [formData, setFormData] = useState({
// //     title: "",
// //     description: "",
// //     price: "",
// //     academicYear: "",
// //     universityId: "",
// //     departmentId: "",
// //     degreeId: "",
// //     subjectId: "",
// //   });

// //   const [contents, setContents] = useState([
// //     { type: "VIDEO", title: "", url: "" },
// //   ]);

// //   const [files, setFiles] = useState([]);

// //   const [universities, setUniversities] = useState([]);
// //   const [departments, setDepartments] = useState([]);
// //   const [degrees, setDegrees] = useState([]);
// //   const [subjects, setSubjects] = useState([]);

// //   useEffect(() => {
// //     fetchUniversities();

// //     if (isEditing) {
// //       fetchKuppi();
// //     }
// //   }, [id]);

// //   useEffect(() => {
// //     if (formData.universityId) {
// //       fetchDepartments(formData.universityId);
// //     }
// //   }, [formData.universityId]);

// //   useEffect(() => {
// //     if (formData.departmentId) {
// //       fetchDegrees(formData.departmentId);
// //     }
// //   }, [formData.departmentId]);

// //   useEffect(() => {
// //     if (formData.degreeId) {
// //       fetchSubjects(formData.degreeId, formData.academicYear);
// //     }
// //   }, [formData.degreeId, formData.academicYear]);

// //   const fetchUniversities = async () => {
// //     try {
// //       const data = await adminService.getAllUniversities();
// //       setUniversities(data);
// //     } catch (err) {
// //       console.error("Failed to fetch universities:", err);
// //     }
// //   };

// //   const fetchDepartments = async (universityId) => {
// //     try {
// //       const data = await adminService.getDepartmentsByUniversityId(
// //         universityId
// //       );
// //       setDepartments(data);
// //     } catch (err) {
// //       console.error("Failed to fetch departments:", err);
// //     }
// //   };

// //   const fetchDegrees = async (departmentId) => {
// //     try {
// //       const data = await adminService.getDegreesByDepartmentId(departmentId);
// //       setDegrees(data);
// //     } catch (err) {
// //       console.error("Failed to fetch degrees:", err);
// //     }
// //   };

// //   const fetchSubjects = async (degreeId, academicYear) => {
// //     if (degreeId && academicYear) {
// //       try {
// //         const data = await adminService.getSubjectsByDegreeAndYear(
// //           degreeId,
// //           academicYear
// //         );
// //         setSubjects(data);
// //       } catch (err) {
// //         console.error("Failed to fetch subjects:", err);
// //       }
// //     }
// //   };

// //   const fetchKuppi = async () => {
// //     try {
// //       setLoading(true);
// //       const kuppi = await tutorService.getKuppiById(id);

// //       setFormData({
// //         title: kuppi.title,
// //         description: kuppi.description,
// //         price: kuppi.price,
// //         academicYear: kuppi.academicYear,
// //         universityId: kuppi.university.id,
// //         departmentId: kuppi.department.id,
// //         degreeId: kuppi.degree.id,
// //         subjectId: kuppi.subject.id,
// //       });

// //       if (kuppi.contents && kuppi.contents.length > 0) {
// //         const initialContents = kuppi.contents.map((content) => ({
// //           type: content.type,
// //           title: content.title,
// //           url: content.url || "",
// //         }));
// //         setContents(initialContents);
// //       }
// //     } catch (err) {
// //       setError("Failed to fetch Kuppi details. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));
// //   };

// //   const handleContentChange = (index, field, value) => {
// //     const updatedContents = [...contents];
// //     updatedContents[index][field] = value;
// //     setContents(updatedContents);
// //   };

// //   const handleFileChange = (index, file) => {
// //     const updatedFiles = [...files];
// //     updatedFiles[index] = file;
// //     setFiles(updatedFiles);
// //   };

// //   const addContent = () => {
// //     setContents([...contents, { type: "VIDEO", title: "", url: "" }]);
// //   };

// //   const removeContent = (index) => {
// //     if (contents.length > 1) {
// //       const updatedContents = contents.filter((_, i) => i !== index);
// //       const updatedFiles = files.filter((_, i) => i !== index);
// //       setContents(updatedContents);
// //       setFiles(updatedFiles);
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setLoading(true);

// //     try {
// //       const kuppiData = {
// //         ...formData,
// //         contents: contents,
// //       };

// //       if (isEditing) {
// //         await tutorService.updateKuppi(id, kuppiData, files);
// //       } else {
// //         await tutorService.createKuppi(kuppiData, files);
// //       }

// //       setSuccess(true);
// //       setTimeout(() => {
// //         navigate("/tutor/dashboard");
// //       }, 2000);
// //     } catch (err) {
// //       setError(
// //         err.response?.data?.message || "Failed to save Kuppi. Please try again."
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
// //               {isEditing ? "Kuppi Updated!" : "Kuppi Created!"}
// //             </h2>
// //             <p className="mt-2 text-sm text-gray-600">
// //               Your Kuppi has been {isEditing ? "updated" : "created"} and will
// //               be reviewed by an admin.
// //             </p>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
// //       </h1>

// //       <div className="bg-white shadow-md rounded-lg p-6">
// //         {error && (
// //           <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
// //             {error}
// //           </div>
// //         )}

// //         <form onSubmit={handleSubmit}>
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// //             <div>
// //               <label
// //                 className="block text-gray-700 text-sm font-bold mb-2"
// //                 htmlFor="title"
// //               >
// //                 Title
// //               </label>
// //               <input
// //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                 id="title"
// //                 name="title"
// //                 type="text"
// //                 placeholder="Kuppi Title"
// //                 value={formData.title}
// //                 onChange={handleChange}
// //                 required
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 className="block text-gray-700 text-sm font-bold mb-2"
// //                 htmlFor="price"
// //               >
// //                 Price (LKR)
// //               </label>
// //               <input
// //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                 id="price"
// //                 name="price"
// //                 type="number"
// //                 step="0.01"
// //                 placeholder="Price"
// //                 value={formData.price}
// //                 onChange={handleChange}
// //                 required
// //               />
// //             </div>
// //           </div>

// //           <div className="mb-6">
// //             <label
// //               className="block text-gray-700 text-sm font-bold mb-2"
// //               htmlFor="description"
// //             >
// //               Description
// //             </label>
// //             <textarea
// //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //               id="description"
// //               name="description"
// //               rows="4"
// //               placeholder="Kuppi Description"
// //               value={formData.description}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
// //             <div>
// //               <label
// //                 className="block text-gray-700 text-sm font-bold mb-2"
// //                 htmlFor="universityId"
// //               >
// //                 University
// //               </label>
// //               <select
// //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                 id="universityId"
// //                 name="universityId"
// //                 value={formData.universityId}
// //                 onChange={handleChange}
// //                 required
// //               >
// //                 <option value="">Select University</option>
// //                 {universities.map((university) => (
// //                   <option key={university.id} value={university.id}>
// //                     {university.name}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>

// //             <div>
// //               <label
// //                 className="block text-gray-700 text-sm font-bold mb-2"
// //                 htmlFor="departmentId"
// //               >
// //                 Department
// //               </label>
// //               <select
// //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                 id="departmentId"
// //                 name="departmentId"
// //                 value={formData.departmentId}
// //                 onChange={handleChange}
// //                 required
// //                 disabled={!formData.universityId}
// //               >
// //                 <option value="">Select Department</option>
// //                 {departments.map((department) => (
// //                   <option key={department.id} value={department.id}>
// //                     {department.name}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>

// //             <div>
// //               <label
// //                 className="block text-gray-700 text-sm font-bold mb-2"
// //                 htmlFor="degreeId"
// //               >
// //                 Degree
// //               </label>
// //               <select
// //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                 id="degreeId"
// //                 name="degreeId"
// //                 value={formData.degreeId}
// //                 onChange={handleChange}
// //                 required
// //                 disabled={!formData.departmentId}
// //               >
// //                 <option value="">Select Degree</option>
// //                 {degrees.map((degree) => (
// //                   <option key={degree.id} value={degree.id}>
// //                     {degree.name}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>

// //             <div>
// //               <label
// //                 className="block text-gray-700 text-sm font-bold mb-2"
// //                 htmlFor="academicYear"
// //               >
// //                 Academic Year
// //               </label>
// //               <input
// //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                 id="academicYear"
// //                 name="academicYear"
// //                 type="number"
// //                 placeholder="Year"
// //                 value={formData.academicYear}
// //                 onChange={handleChange}
// //                 required
// //               />
// //             </div>
// //           </div>

// //           <div className="mb-6">
// //             <label
// //               className="block text-gray-700 text-sm font-bold mb-2"
// //               htmlFor="subjectId"
// //             >
// //               Subject
// //             </label>
// //             <select
// //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //               id="subjectId"
// //               name="subjectId"
// //               value={formData.subjectId}
// //               onChange={handleChange}
// //               required
// //               disabled={!formData.degreeId || !formData.academicYear}
// //             >
// //               <option value="">Select Subject</option>
// //               {subjects.map((subject) => (
// //                 <option key={subject.id} value={subject.id}>
// //                   {subject.name}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           <div className="mb-6">
// //             <h3 className="text-lg font-semibold text-gray-700 mb-4">
// //               Kuppi Content
// //             </h3>

// //             {contents.map((content, index) => (
// //               <div key={index} className="border rounded-lg p-4 mb-4">
// //                 <div className="flex justify-between items-center mb-4">
// //                   <h4 className="text-md font-medium text-gray-700">
// //                     Content Item {index + 1}
// //                   </h4>
// //                   {contents.length > 1 && (
// //                     <button
// //                       type="button"
// //                       className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm"
// //                       onClick={() => removeContent(index)}
// //                     >
// //                       Remove
// //                     </button>
// //                   )}
// //                 </div>

// //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
// //                   <div>
// //                     <label
// //                       className="block text-gray-700 text-sm font-bold mb-2"
// //                       htmlFor={`type-${index}`}
// //                     >
// //                       Content Type
// //                     </label>
// //                     <select
// //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                       id={`type-${index}`}
// //                       value={content.type}
// //                       onChange={(e) =>
// //                         handleContentChange(index, "type", e.target.value)
// //                       }
// //                       required
// //                     >
// //                       <option value="VIDEO">Video</option>
// //                       <option value="DOCUMENT">Document</option>
// //                       <option value="QUIZ">Quiz</option>
// //                       <option value="LINK">External Link</option>
// //                     </select>
// //                   </div>

// //                   <div>
// //                     <label
// //                       className="block text-gray-700 text-sm font-bold mb-2"
// //                       htmlFor={`title-${index}`}
// //                     >
// //                       Title
// //                     </label>
// //                     <input
// //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                       id={`title-${index}`}
// //                       type="text"
// //                       placeholder="Content Title"
// //                       value={content.title}
// //                       onChange={(e) =>
// //                         handleContentChange(index, "title", e.target.value)
// //                       }
// //                       required
// //                     />
// //                   </div>
// //                 </div>

// //                 {content.type === "LINK" ? (
// //                   <div className="mb-4">
// //                     <label
// //                       className="block text-gray-700 text-sm font-bold mb-2"
// //                       htmlFor={`url-${index}`}
// //                     >
// //                       URL
// //                     </label>
// //                     <input
// //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                       id={`url-${index}`}
// //                       type="url"
// //                       placeholder="https://example.com"
// //                       value={content.url}
// //                       onChange={(e) =>
// //                         handleContentChange(index, "url", e.target.value)
// //                       }
// //                       required
// //                     />
// //                   </div>
// //                 ) : (
// //                   <div className="mb-4">
// //                     <label
// //                       className="block text-gray-700 text-sm font-bold mb-2"
// //                       htmlFor={`file-${index}`}
// //                     >
// //                       Upload File
// //                     </label>
// //                     <input
// //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                       id={`file-${index}`}
// //                       type="file"
// //                       onChange={(e) =>
// //                         handleFileChange(index, e.target.files[0])
// //                       }
// //                       required={!isEditing}
// //                     />
// //                   </div>
// //                 )}
// //               </div>
// //             ))}

// //             <button
// //               type="button"
// //               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
// //               onClick={addContent}
// //             >
// //               Add Content
// //             </button>
// //           </div>

// //           <div className="flex justify-end">
// //             <button
// //               type="button"
// //               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// //               onClick={() => navigate("/tutor/dashboard")}
// //             >
// //               Cancel
// //             </button>
// //             <button
// //               type="submit"
// //               disabled={loading}
// //               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
// //             >
// //               {loading
// //                 ? "Saving..."
// //                 : isEditing
// //                 ? "Update Kuppi"
// //                 : "Create Kuppi"}
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default KuppiForm;

// // src/pages/KuppiForm.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import tutorService from "../services/tutorService";
// import authService from "../services/authService";

// const KuppiForm = () => {
//   const { user } = useAuth();
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const isEditing = Boolean(id);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);

//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     price: "",
//     subjectId: "",
//   });

//   const [contents, setContents] = useState([
//     { type: "VIDEO", title: "", url: "", textDescription: "" },
//   ]);

//   const [academicInfo, setAcademicInfo] = useState(null);
//   const [subjects, setSubjects] = useState([]);

//   useEffect(() => {
//     fetchAcademicInfo();

//     if (isEditing) {
//       fetchKuppi();
//     }
//   }, [id]);

//   useEffect(() => {
//     if (academicInfo) {
//       fetchSubjects();
//     }
//   }, [academicInfo]);

//   const fetchAcademicInfo = async () => {
//     try {
//       const data = await authService.getTutorAcademicInfo();
//       setAcademicInfo(data);
//     } catch (err) {
//       setError("Failed to fetch academic information. Please try again.");
//       console.error(err);
//     }
//   };

//   const fetchSubjects = async () => {
//     try {
//       const data = await tutorService.getSubjectsForTutor();
//       setSubjects(data);
//     } catch (err) {
//       setError("Failed to fetch subjects. Please try again.");
//       console.error(err);
//     }
//   };

//   const fetchKuppi = async () => {
//     try {
//       setLoading(true);
//       const kuppi = await tutorService.getKuppiById(id);

//       setFormData({
//         title: kuppi.title,
//         description: kuppi.description,
//         price: kuppi.price,
//         subjectId: kuppi.subject.id,
//       });

//       if (kuppi.contents && kuppi.contents.length > 0) {
//         const initialContents = kuppi.contents.map((content) => ({
//           type: content.type,
//           title: content.title,
//           url: content.url || "",
//           textDescription: content.textDescription || "",
//         }));
//         setContents(initialContents);
//       }
//     } catch (err) {
//       setError("Failed to fetch Kuppi details. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleContentChange = (index, field, value) => {
//     const updatedContents = [...contents];
//     updatedContents[index][field] = value;
//     setContents(updatedContents);
//   };

//   const addContent = () => {
//     setContents([
//       ...contents,
//       { type: "VIDEO", title: "", url: "", textDescription: "" },
//     ]);
//   };

//   const removeContent = (index) => {
//     if (contents.length > 1) {
//       const updatedContents = contents.filter((_, i) => i !== index);
//       setContents(updatedContents);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const kuppiData = {
//         ...formData,
//         contents: contents,
//       };

//       if (isEditing) {
//         await tutorService.updateKuppi(id, kuppiData);
//       } else {
//         await tutorService.createKuppi(kuppiData);
//       }

//       setSuccess(true);
//       setTimeout(() => {
//         navigate("/tutor/dashboard");
//       }, 2000);
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to save Kuppi. Please try again."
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
//               {isEditing ? "Kuppi Updated!" : "Kuppi Created!"}
//             </h2>
//             <p className="mt-2 text-sm text-gray-600">
//               Your Kuppi has been {isEditing ? "updated" : "created"} and will
//               be reviewed by an admin.
//             </p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">
//         {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
//       </h1>

//       <div className="bg-white shadow-md rounded-lg p-6">
//         {error && (
//           <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
//             {error}
//           </div>
//         )}

//         {academicInfo && (
//           <div className="bg-blue-50 p-4 rounded-md mb-6">
//             <h3 className="text-lg font-medium text-blue-800 mb-2">
//               Your Academic Information
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//               <div>
//                 <span className="text-sm font-medium text-blue-700">
//                   University:
//                 </span>
//                 <p className="text-blue-900">{academicInfo.university.name}</p>
//               </div>
//               <div>
//                 <span className="text-sm font-medium text-blue-700">
//                   Department:
//                 </span>
//                 <p className="text-blue-900">{academicInfo.department.name}</p>
//               </div>
//               <div>
//                 <span className="text-sm font-medium text-blue-700">
//                   Degree:
//                 </span>
//                 <p className="text-blue-900">{academicInfo.degree.name}</p>
//               </div>
//               <div>
//                 <span className="text-sm font-medium text-blue-700">
//                   Academic Year:
//                 </span>
//                 <p className="text-blue-900">{academicInfo.academicYear}</p>
//               </div>
//             </div>
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//             <div>
//               <label
//                 className="block text-gray-700 text-sm font-bold mb-2"
//                 htmlFor="title"
//               >
//                 Title
//               </label>
//               <input
//                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                 id="title"
//                 name="title"
//                 type="text"
//                 placeholder="Kuppi Title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div>
//               <label
//                 className="block text-gray-700 text-sm font-bold mb-2"
//                 htmlFor="price"
//               >
//                 Price (LKR)
//               </label>
//               <input
//                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                 id="price"
//                 name="price"
//                 type="number"
//                 step="0.01"
//                 placeholder="Price"
//                 value={formData.price}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//           </div>

//           <div className="mb-6">
//             <label
//               className="block text-gray-700 text-sm font-bold mb-2"
//               htmlFor="description"
//             >
//               Description
//             </label>
//             <textarea
//               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               id="description"
//               name="description"
//               rows="4"
//               placeholder="Kuppi Description"
//               value={formData.description}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-6">
//             <label
//               className="block text-gray-700 text-sm font-bold mb-2"
//               htmlFor="subjectId"
//             >
//               Subject
//             </label>
//             <select
//               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               id="subjectId"
//               name="subjectId"
//               value={formData.subjectId}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Subject</option>
//               {subjects.map((subject) => (
//                 <option key={subject.id} value={subject.id}>
//                   {subject.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="mb-6">
//             <h3 className="text-lg font-semibold text-gray-700 mb-4">
//               Kuppi Content
//             </h3>

//             {contents.map((content, index) => (
//               <div key={index} className="border rounded-lg p-4 mb-4">
//                 <div className="flex justify-between items-center mb-4">
//                   <h4 className="text-md font-medium text-gray-700">
//                     Content Item {index + 1}
//                   </h4>
//                   {contents.length > 1 && (
//                     <button
//                       type="button"
//                       className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm"
//                       onClick={() => removeContent(index)}
//                     >
//                       Remove
//                     </button>
//                   )}
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                   <div>
//                     <label
//                       className="block text-gray-700 text-sm font-bold mb-2"
//                       htmlFor={`type-${index}`}
//                     >
//                       Content Type
//                     </label>
//                     <select
//                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                       id={`type-${index}`}
//                       value={content.type}
//                       onChange={(e) =>
//                         handleContentChange(index, "type", e.target.value)
//                       }
//                       required
//                     >
//                       <option value="VIDEO">YouTube Video</option>
//                       <option value="DOCUMENT">Text Document</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label
//                       className="block text-gray-700 text-sm font-bold mb-2"
//                       htmlFor={`title-${index}`}
//                     >
//                       Title
//                     </label>
//                     <input
//                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                       id={`title-${index}`}
//                       type="text"
//                       placeholder="Content Title"
//                       value={content.title}
//                       onChange={(e) =>
//                         handleContentChange(index, "title", e.target.value)
//                       }
//                       required
//                     />
//                   </div>
//                 </div>

//                 {content.type === "VIDEO" ? (
//                   <div className="mb-4">
//                     <label
//                       className="block text-gray-700 text-sm font-bold mb-2"
//                       htmlFor={`url-${index}`}
//                     >
//                       YouTube URL
//                     </label>
//                     <input
//                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                       id={`url-${index}`}
//                       type="url"
//                       placeholder="https://www.youtube.com/watch?v=..."
//                       value={content.url}
//                       onChange={(e) =>
//                         handleContentChange(index, "url", e.target.value)
//                       }
//                       required
//                     />
//                   </div>
//                 ) : (
//                   <div className="mb-4">
//                     <label
//                       className="block text-gray-700 text-sm font-bold mb-2"
//                       htmlFor={`textDescription-${index}`}
//                     >
//                       Document Content
//                     </label>
//                     <textarea
//                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                       id={`textDescription-${index}`}
//                       rows="6"
//                       placeholder="Enter your document content here..."
//                       value={content.textDescription}
//                       onChange={(e) =>
//                         handleContentChange(
//                           index,
//                           "textDescription",
//                           e.target.value
//                         )
//                       }
//                       required
//                     />
//                   </div>
//                 )}
//               </div>
//             ))}

//             <button
//               type="button"
//               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
//               onClick={addContent}
//             >
//               Add Content
//             </button>
//           </div>

//           <div className="flex justify-end">
//             <button
//               type="button"
//               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
//               onClick={() => navigate("/tutor/dashboard")}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
//             >
//               {loading
//                 ? "Saving..."
//                 : isEditing
//                 ? "Update Kuppi"
//                 : "Create Kuppi"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default KuppiForm;

// src/pages/KuppiForm.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import tutorService from "../services/tutorService";
import authService from "../services/authService";

const KuppiForm = () => {
  const { user } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    subjectId: "",
  });

  const [contents, setContents] = useState([
    { type: "VIDEO", title: "", url: "", textDescription: "" },
  ]);

  const [academicInfo, setAcademicInfo] = useState(null);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    console.log("[KuppiForm] Component mounted / id changed →", id);
    console.log("[KuppiForm] Current logged-in user:", user);

    fetchAcademicInfo();

    if (isEditing) {
      console.log(
        "[KuppiForm] Editing existing Kuppi → fetching data for ID:",
        id
      );
      fetchKuppi();
    }

    // Cleanup log when component unmounts (helps detect StrictMode double-mount)
    return () => {
      console.log("[KuppiForm] Component unmounting");
    };
  }, [id]);

  useEffect(() => {
    console.log("[KuppiForm] academicInfo changed →", academicInfo);

    if (academicInfo) {
      console.log(
        "[KuppiForm] academicInfo is available → triggering subjects fetch"
      );
      fetchSubjects();
    } else {
      console.log("[KuppiForm] academicInfo is still null → waiting...");
    }
  }, [academicInfo]);

  const fetchAcademicInfo = async () => {
    console.count("[fetchAcademicInfo] called");
    try {
      const data = await authService.getTutorAcademicInfo();
      console.log("[fetchAcademicInfo] SUCCESS - received data:", data);
      setAcademicInfo(data);
    } catch (err) {
      console.error("[fetchAcademicInfo] ERROR:", err);
      if (err.response) {
        console.error("   → HTTP Status:", err.response.status);
        console.error("   → Response data:", err.response.data);
        console.error("   → Headers:", err.response.headers);
      } else if (err.request) {
        console.error(
          "   → No response received - network issue?",
          err.request
        );
      } else {
        console.error("   → Setup error:", err.message);
      }
      setError("Failed to fetch academic information. Please try again.");
    }
  };

  const fetchSubjects = async () => {
    console.count("[fetchSubjects] called");
    try {
      const data = await tutorService.getSubjectsForTutor();
      console.log("[fetchSubjects] SUCCESS - received subjects:", data);
      setSubjects(data || []);
    } catch (err) {
      console.error("[fetchSubjects] ERROR:", err);
      if (err.response) {
        console.error("   → HTTP Status:", err.response.status);
        console.error("   → Response data:", err.response.data);
        console.error("   → Full response:", err.response);
      }
      setError("Failed to fetch subjects. Please try again.");
    }
  };

  const fetchKuppi = async () => {
    console.log("[fetchKuppi] Starting - ID:", id);
    try {
      setLoading(true);
      const kuppi = await tutorService.getKuppiById(id);
      console.log("[fetchKuppi] SUCCESS - loaded kuppi:", kuppi);

      setFormData({
        title: kuppi.title || "",
        description: kuppi.description || "",
        price: kuppi.price || "",
        subjectId: kuppi.subject?.id || "",
      });

      if (kuppi.contents && kuppi.contents.length > 0) {
        console.log("[fetchKuppi] Found contents:", kuppi.contents.length);
        const initialContents = kuppi.contents.map((content) => ({
          type: content.type || "VIDEO",
          title: content.title || "",
          url: content.url || "",
          textDescription: content.textDescription || "",
        }));
        setContents(initialContents);
      }
    } catch (err) {
      console.error("[fetchKuppi] ERROR:", err);
      setError("Failed to fetch Kuppi details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContentChange = (index, field, value) => {
    const updatedContents = [...contents];
    updatedContents[index][field] = value;
    setContents(updatedContents);
  };

  const addContent = () => {
    setContents([
      ...contents,
      { type: "VIDEO", title: "", url: "", textDescription: "" },
    ]);
  };

  const removeContent = (index) => {
    if (contents.length > 1) {
      const updatedContents = contents.filter((_, i) => i !== index);
      setContents(updatedContents);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const kuppiData = {
        ...formData,
        contents: contents,
      };

      if (isEditing) {
        console.log("[handleSubmit] Updating Kuppi", id);
        await tutorService.updateKuppi(id, kuppiData);
      } else {
        console.log("[handleSubmit] Creating new Kuppi");
        await tutorService.createKuppi(kuppiData);
      }

      setSuccess(true);
      setTimeout(() => {
        navigate("/tutor/dashboard");
      }, 2000);
    } catch (err) {
      console.error("[handleSubmit] ERROR:", err);
      setError(
        err.response?.data?.message || "Failed to save Kuppi. Please try again."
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
              {isEditing ? "Kuppi Updated!" : "Kuppi Created!"}
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Your Kuppi has been {isEditing ? "updated" : "created"} and will
              be reviewed by an admin.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
      </h1>

      {/* Debug status line */}
      <div style={{ marginBottom: 16, fontSize: "0.95rem", color: "#555" }}>
        Debug: Subjects: {subjects.length} loaded | Academic info:{" "}
        {academicInfo ? "loaded" : "not loaded yet"}
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
            {error}
          </div>
        )}

        {academicInfo && (
          <div className="bg-blue-50 p-4 rounded-md mb-6">
            <h3 className="text-lg font-medium text-blue-800 mb-2">
              Your Academic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <span className="text-sm font-medium text-blue-700">
                  University:
                </span>
                <p className="text-blue-900">
                  {academicInfo.university?.name || "—"}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-blue-700">
                  Department:
                </span>
                <p className="text-blue-900">
                  {academicInfo.department?.name || "—"}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-blue-700">
                  Degree:
                </span>
                <p className="text-blue-900">
                  {academicInfo.degree?.name || "—"}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-blue-700">
                  Academic Year:
                </span>
                <p className="text-blue-900">
                  {academicInfo.academicYear || "—"}
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="title"
              >
                Title
              </label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="title"
                name="title"
                type="text"
                placeholder="Kuppi Title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="price"
              >
                Price (LKR)
              </label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="price"
                name="price"
                type="number"
                step="0.01"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="description"
            >
              Description
            </label>
            <textarea
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="description"
              name="description"
              rows="4"
              placeholder="Kuppi Description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-6">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="subjectId"
            >
              Subject
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="subjectId"
              name="subjectId"
              value={formData.subjectId}
              onChange={handleChange}
              required
            >
              <option value="">Select Subject</option>
              {subjects.length === 0 && (
                <option disabled>No subjects available</option>
              )}
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Kuppi Content
            </h3>

            {contents.map((content, index) => (
              <div key={index} className="border rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-md font-medium text-gray-700">
                    Content Item {index + 1}
                  </h4>
                  {contents.length > 1 && (
                    <button
                      type="button"
                      className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm"
                      onClick={() => removeContent(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      className="block text-gray-700 text-sm font-bold mb-2"
                      htmlFor={`type-${index}`}
                    >
                      Content Type
                    </label>
                    <select
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      id={`type-${index}`}
                      value={content.type}
                      onChange={(e) =>
                        handleContentChange(index, "type", e.target.value)
                      }
                      required
                    >
                      <option value="VIDEO">YouTube Video</option>
                      <option value="DOCUMENT">Text Document</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className="block text-gray-700 text-sm font-bold mb-2"
                      htmlFor={`title-${index}`}
                    >
                      Title
                    </label>
                    <input
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      id={`title-${index}`}
                      type="text"
                      placeholder="Content Title"
                      value={content.title}
                      onChange={(e) =>
                        handleContentChange(index, "title", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                {content.type === "VIDEO" ? (
                  <div className="mb-4">
                    <label
                      className="block text-gray-700 text-sm font-bold mb-2"
                      htmlFor={`url-${index}`}
                    >
                      YouTube URL
                    </label>
                    <input
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      id={`url-${index}`}
                      type="url"
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={content.url}
                      onChange={(e) =>
                        handleContentChange(index, "url", e.target.value)
                      }
                      required
                    />
                  </div>
                ) : (
                  <div className="mb-4">
                    <label
                      className="block text-gray-700 text-sm font-bold mb-2"
                      htmlFor={`textDescription-${index}`}
                    >
                      Document Content
                    </label>
                    <textarea
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      id={`textDescription-${index}`}
                      rows="6"
                      placeholder="Enter your document content here..."
                      value={content.textDescription}
                      onChange={(e) =>
                        handleContentChange(
                          index,
                          "textDescription",
                          e.target.value
                        )
                      }
                      required
                    />
                  </div>
                )}
              </div>
            ))}

            <button
              type="button"
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
              onClick={addContent}
            >
              Add Content
            </button>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
              onClick={() => navigate("/tutor/dashboard")}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : isEditing
                ? "Update Kuppi"
                : "Create Kuppi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default KuppiForm;
