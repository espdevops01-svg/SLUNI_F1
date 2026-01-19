// // // // // src/pages/KuppiForm.jsx
// // // // import React, { useState, useEffect } from "react";
// // // // import { useParams, useNavigate } from "react-router-dom";
// // // // import { useAuth } from "../utils/AuthContext";
// // // // import tutorService from "../services/tutorService";
// // // // import adminService from "../services/adminService";

// // // // const KuppiForm = () => {
// // // //   const { user } = useAuth();
// // // //   const { id } = useParams();
// // // //   const navigate = useNavigate();
// // // //   const isEditing = Boolean(id);

// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState("");
// // // //   const [success, setSuccess] = useState(false);

// // // //   const [formData, setFormData] = useState({
// // // //     title: "",
// // // //     description: "",
// // // //     price: "",
// // // //     academicYear: "",
// // // //     universityId: "",
// // // //     departmentId: "",
// // // //     degreeId: "",
// // // //     subjectId: "",
// // // //   });

// // // //   const [contents, setContents] = useState([
// // // //     { type: "VIDEO", title: "", url: "" },
// // // //   ]);

// // // //   const [files, setFiles] = useState([]);

// // // //   const [universities, setUniversities] = useState([]);
// // // //   const [departments, setDepartments] = useState([]);
// // // //   const [degrees, setDegrees] = useState([]);
// // // //   const [subjects, setSubjects] = useState([]);

// // // //   useEffect(() => {
// // // //     fetchUniversities();

// // // //     if (isEditing) {
// // // //       fetchKuppi();
// // // //     }
// // // //   }, [id]);

// // // //   useEffect(() => {
// // // //     if (formData.universityId) {
// // // //       fetchDepartments(formData.universityId);
// // // //     }
// // // //   }, [formData.universityId]);

// // // //   useEffect(() => {
// // // //     if (formData.departmentId) {
// // // //       fetchDegrees(formData.departmentId);
// // // //     }
// // // //   }, [formData.departmentId]);

// // // //   useEffect(() => {
// // // //     if (formData.degreeId) {
// // // //       fetchSubjects(formData.degreeId, formData.academicYear);
// // // //     }
// // // //   }, [formData.degreeId, formData.academicYear]);

// // // //   const fetchUniversities = async () => {
// // // //     try {
// // // //       const data = await adminService.getAllUniversities();
// // // //       setUniversities(data);
// // // //     } catch (err) {
// // // //       console.error("Failed to fetch universities:", err);
// // // //     }
// // // //   };

// // // //   const fetchDepartments = async (universityId) => {
// // // //     try {
// // // //       const data = await adminService.getDepartmentsByUniversityId(
// // // //         universityId
// // // //       );
// // // //       setDepartments(data);
// // // //     } catch (err) {
// // // //       console.error("Failed to fetch departments:", err);
// // // //     }
// // // //   };

// // // //   const fetchDegrees = async (departmentId) => {
// // // //     try {
// // // //       const data = await adminService.getDegreesByDepartmentId(departmentId);
// // // //       setDegrees(data);
// // // //     } catch (err) {
// // // //       console.error("Failed to fetch degrees:", err);
// // // //     }
// // // //   };

// // // //   const fetchSubjects = async (degreeId, academicYear) => {
// // // //     if (degreeId && academicYear) {
// // // //       try {
// // // //         const data = await adminService.getSubjectsByDegreeAndYear(
// // // //           degreeId,
// // // //           academicYear
// // // //         );
// // // //         setSubjects(data);
// // // //       } catch (err) {
// // // //         console.error("Failed to fetch subjects:", err);
// // // //       }
// // // //     }
// // // //   };

// // // //   const fetchKuppi = async () => {
// // // //     try {
// // // //       setLoading(true);
// // // //       const kuppi = await tutorService.getKuppiById(id);

// // // //       setFormData({
// // // //         title: kuppi.title,
// // // //         description: kuppi.description,
// // // //         price: kuppi.price,
// // // //         academicYear: kuppi.academicYear,
// // // //         universityId: kuppi.university.id,
// // // //         departmentId: kuppi.department.id,
// // // //         degreeId: kuppi.degree.id,
// // // //         subjectId: kuppi.subject.id,
// // // //       });

// // // //       if (kuppi.contents && kuppi.contents.length > 0) {
// // // //         const initialContents = kuppi.contents.map((content) => ({
// // // //           type: content.type,
// // // //           title: content.title,
// // // //           url: content.url || "",
// // // //         }));
// // // //         setContents(initialContents);
// // // //       }
// // // //     } catch (err) {
// // // //       setError("Failed to fetch Kuppi details. Please try again.");
// // // //       console.error(err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const handleChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setFormData((prev) => ({
// // // //       ...prev,
// // // //       [name]: value,
// // // //     }));
// // // //   };

// // // //   const handleContentChange = (index, field, value) => {
// // // //     const updatedContents = [...contents];
// // // //     updatedContents[index][field] = value;
// // // //     setContents(updatedContents);
// // // //   };

// // // //   const handleFileChange = (index, file) => {
// // // //     const updatedFiles = [...files];
// // // //     updatedFiles[index] = file;
// // // //     setFiles(updatedFiles);
// // // //   };

// // // //   const addContent = () => {
// // // //     setContents([...contents, { type: "VIDEO", title: "", url: "" }]);
// // // //   };

// // // //   const removeContent = (index) => {
// // // //     if (contents.length > 1) {
// // // //       const updatedContents = contents.filter((_, i) => i !== index);
// // // //       const updatedFiles = files.filter((_, i) => i !== index);
// // // //       setContents(updatedContents);
// // // //       setFiles(updatedFiles);
// // // //     }
// // // //   };

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     setError("");
// // // //     setLoading(true);

// // // //     try {
// // // //       const kuppiData = {
// // // //         ...formData,
// // // //         contents: contents,
// // // //       };

// // // //       if (isEditing) {
// // // //         await tutorService.updateKuppi(id, kuppiData, files);
// // // //       } else {
// // // //         await tutorService.createKuppi(kuppiData, files);
// // // //       }

// // // //       setSuccess(true);
// // // //       setTimeout(() => {
// // // //         navigate("/tutor/dashboard");
// // // //       }, 2000);
// // // //     } catch (err) {
// // // //       setError(
// // // //         err.response?.data?.message || "Failed to save Kuppi. Please try again."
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
// // // //               {isEditing ? "Kuppi Updated!" : "Kuppi Created!"}
// // // //             </h2>
// // // //             <p className="mt-2 text-sm text-gray-600">
// // // //               Your Kuppi has been {isEditing ? "updated" : "created"} and will
// // // //               be reviewed by an admin.
// // // //             </p>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <div className="container mx-auto px-4 py-8">
// // // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // // //         {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
// // // //       </h1>

// // // //       <div className="bg-white shadow-md rounded-lg p-6">
// // // //         {error && (
// // // //           <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
// // // //             {error}
// // // //           </div>
// // // //         )}

// // // //         <form onSubmit={handleSubmit}>
// // // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // // //             <div>
// // // //               <label
// // // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // // //                 htmlFor="title"
// // // //               >
// // // //                 Title
// // // //               </label>
// // // //               <input
// // // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                 id="title"
// // // //                 name="title"
// // // //                 type="text"
// // // //                 placeholder="Kuppi Title"
// // // //                 value={formData.title}
// // // //                 onChange={handleChange}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             <div>
// // // //               <label
// // // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // // //                 htmlFor="price"
// // // //               >
// // // //                 Price (LKR)
// // // //               </label>
// // // //               <input
// // // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                 id="price"
// // // //                 name="price"
// // // //                 type="number"
// // // //                 step="0.01"
// // // //                 placeholder="Price"
// // // //                 value={formData.price}
// // // //                 onChange={handleChange}
// // // //                 required
// // // //               />
// // // //             </div>
// // // //           </div>

// // // //           <div className="mb-6">
// // // //             <label
// // // //               className="block text-gray-700 text-sm font-bold mb-2"
// // // //               htmlFor="description"
// // // //             >
// // // //               Description
// // // //             </label>
// // // //             <textarea
// // // //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //               id="description"
// // // //               name="description"
// // // //               rows="4"
// // // //               placeholder="Kuppi Description"
// // // //               value={formData.description}
// // // //               onChange={handleChange}
// // // //               required
// // // //             />
// // // //           </div>

// // // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
// // // //             <div>
// // // //               <label
// // // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // // //                 htmlFor="universityId"
// // // //               >
// // // //                 University
// // // //               </label>
// // // //               <select
// // // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                 id="universityId"
// // // //                 name="universityId"
// // // //                 value={formData.universityId}
// // // //                 onChange={handleChange}
// // // //                 required
// // // //               >
// // // //                 <option value="">Select University</option>
// // // //                 {universities.map((university) => (
// // // //                   <option key={university.id} value={university.id}>
// // // //                     {university.name}
// // // //                   </option>
// // // //                 ))}
// // // //               </select>
// // // //             </div>

// // // //             <div>
// // // //               <label
// // // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // // //                 htmlFor="departmentId"
// // // //               >
// // // //                 Department
// // // //               </label>
// // // //               <select
// // // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                 id="departmentId"
// // // //                 name="departmentId"
// // // //                 value={formData.departmentId}
// // // //                 onChange={handleChange}
// // // //                 required
// // // //                 disabled={!formData.universityId}
// // // //               >
// // // //                 <option value="">Select Department</option>
// // // //                 {departments.map((department) => (
// // // //                   <option key={department.id} value={department.id}>
// // // //                     {department.name}
// // // //                   </option>
// // // //                 ))}
// // // //               </select>
// // // //             </div>

// // // //             <div>
// // // //               <label
// // // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // // //                 htmlFor="degreeId"
// // // //               >
// // // //                 Degree
// // // //               </label>
// // // //               <select
// // // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                 id="degreeId"
// // // //                 name="degreeId"
// // // //                 value={formData.degreeId}
// // // //                 onChange={handleChange}
// // // //                 required
// // // //                 disabled={!formData.departmentId}
// // // //               >
// // // //                 <option value="">Select Degree</option>
// // // //                 {degrees.map((degree) => (
// // // //                   <option key={degree.id} value={degree.id}>
// // // //                     {degree.name}
// // // //                   </option>
// // // //                 ))}
// // // //               </select>
// // // //             </div>

// // // //             <div>
// // // //               <label
// // // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // // //                 htmlFor="academicYear"
// // // //               >
// // // //                 Academic Year
// // // //               </label>
// // // //               <input
// // // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                 id="academicYear"
// // // //                 name="academicYear"
// // // //                 type="number"
// // // //                 placeholder="Year"
// // // //                 value={formData.academicYear}
// // // //                 onChange={handleChange}
// // // //                 required
// // // //               />
// // // //             </div>
// // // //           </div>

// // // //           <div className="mb-6">
// // // //             <label
// // // //               className="block text-gray-700 text-sm font-bold mb-2"
// // // //               htmlFor="subjectId"
// // // //             >
// // // //               Subject
// // // //             </label>
// // // //             <select
// // // //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //               id="subjectId"
// // // //               name="subjectId"
// // // //               value={formData.subjectId}
// // // //               onChange={handleChange}
// // // //               required
// // // //               disabled={!formData.degreeId || !formData.academicYear}
// // // //             >
// // // //               <option value="">Select Subject</option>
// // // //               {subjects.map((subject) => (
// // // //                 <option key={subject.id} value={subject.id}>
// // // //                   {subject.name}
// // // //                 </option>
// // // //               ))}
// // // //             </select>
// // // //           </div>

// // // //           <div className="mb-6">
// // // //             <h3 className="text-lg font-semibold text-gray-700 mb-4">
// // // //               Kuppi Content
// // // //             </h3>

// // // //             {contents.map((content, index) => (
// // // //               <div key={index} className="border rounded-lg p-4 mb-4">
// // // //                 <div className="flex justify-between items-center mb-4">
// // // //                   <h4 className="text-md font-medium text-gray-700">
// // // //                     Content Item {index + 1}
// // // //                   </h4>
// // // //                   {contents.length > 1 && (
// // // //                     <button
// // // //                       type="button"
// // // //                       className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm"
// // // //                       onClick={() => removeContent(index)}
// // // //                     >
// // // //                       Remove
// // // //                     </button>
// // // //                   )}
// // // //                 </div>

// // // //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
// // // //                   <div>
// // // //                     <label
// // // //                       className="block text-gray-700 text-sm font-bold mb-2"
// // // //                       htmlFor={`type-${index}`}
// // // //                     >
// // // //                       Content Type
// // // //                     </label>
// // // //                     <select
// // // //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                       id={`type-${index}`}
// // // //                       value={content.type}
// // // //                       onChange={(e) =>
// // // //                         handleContentChange(index, "type", e.target.value)
// // // //                       }
// // // //                       required
// // // //                     >
// // // //                       <option value="VIDEO">Video</option>
// // // //                       <option value="DOCUMENT">Document</option>
// // // //                       <option value="QUIZ">Quiz</option>
// // // //                       <option value="LINK">External Link</option>
// // // //                     </select>
// // // //                   </div>

// // // //                   <div>
// // // //                     <label
// // // //                       className="block text-gray-700 text-sm font-bold mb-2"
// // // //                       htmlFor={`title-${index}`}
// // // //                     >
// // // //                       Title
// // // //                     </label>
// // // //                     <input
// // // //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                       id={`title-${index}`}
// // // //                       type="text"
// // // //                       placeholder="Content Title"
// // // //                       value={content.title}
// // // //                       onChange={(e) =>
// // // //                         handleContentChange(index, "title", e.target.value)
// // // //                       }
// // // //                       required
// // // //                     />
// // // //                   </div>
// // // //                 </div>

// // // //                 {content.type === "LINK" ? (
// // // //                   <div className="mb-4">
// // // //                     <label
// // // //                       className="block text-gray-700 text-sm font-bold mb-2"
// // // //                       htmlFor={`url-${index}`}
// // // //                     >
// // // //                       URL
// // // //                     </label>
// // // //                     <input
// // // //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                       id={`url-${index}`}
// // // //                       type="url"
// // // //                       placeholder="https://example.com"
// // // //                       value={content.url}
// // // //                       onChange={(e) =>
// // // //                         handleContentChange(index, "url", e.target.value)
// // // //                       }
// // // //                       required
// // // //                     />
// // // //                   </div>
// // // //                 ) : (
// // // //                   <div className="mb-4">
// // // //                     <label
// // // //                       className="block text-gray-700 text-sm font-bold mb-2"
// // // //                       htmlFor={`file-${index}`}
// // // //                     >
// // // //                       Upload File
// // // //                     </label>
// // // //                     <input
// // // //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // // //                       id={`file-${index}`}
// // // //                       type="file"
// // // //                       onChange={(e) =>
// // // //                         handleFileChange(index, e.target.files[0])
// // // //                       }
// // // //                       required={!isEditing}
// // // //                     />
// // // //                   </div>
// // // //                 )}
// // // //               </div>
// // // //             ))}

// // // //             <button
// // // //               type="button"
// // // //               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
// // // //               onClick={addContent}
// // // //             >
// // // //               Add Content
// // // //             </button>
// // // //           </div>

// // // //           <div className="flex justify-end">
// // // //             <button
// // // //               type="button"
// // // //               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// // // //               onClick={() => navigate("/tutor/dashboard")}
// // // //             >
// // // //               Cancel
// // // //             </button>
// // // //             <button
// // // //               type="submit"
// // // //               disabled={loading}
// // // //               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
// // // //             >
// // // //               {loading
// // // //                 ? "Saving..."
// // // //                 : isEditing
// // // //                 ? "Update Kuppi"
// // // //                 : "Create Kuppi"}
// // // //             </button>
// // // //           </div>
// // // //         </form>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default KuppiForm;

// // // // src/pages/KuppiForm.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { useParams, useNavigate } from "react-router-dom";
// // // import { useAuth } from "../utils/AuthContext";
// // // import tutorService from "../services/tutorService";
// // // import authService from "../services/authService";

// // // const KuppiForm = () => {
// // //   const { user } = useAuth();
// // //   const { id } = useParams();
// // //   const navigate = useNavigate();
// // //   const isEditing = Boolean(id);

// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");
// // //   const [success, setSuccess] = useState(false);

// // //   const [formData, setFormData] = useState({
// // //     title: "",
// // //     description: "",
// // //     price: "",
// // //     subjectId: "",
// // //   });

// // //   const [contents, setContents] = useState([
// // //     { type: "VIDEO", title: "", url: "", textDescription: "" },
// // //   ]);

// // //   const [academicInfo, setAcademicInfo] = useState(null);
// // //   const [subjects, setSubjects] = useState([]);

// // //   useEffect(() => {
// // //     fetchAcademicInfo();

// // //     if (isEditing) {
// // //       fetchKuppi();
// // //     }
// // //   }, [id]);

// // //   useEffect(() => {
// // //     if (academicInfo) {
// // //       fetchSubjects();
// // //     }
// // //   }, [academicInfo]);

// // //   const fetchAcademicInfo = async () => {
// // //     try {
// // //       const data = await authService.getTutorAcademicInfo();
// // //       setAcademicInfo(data);
// // //     } catch (err) {
// // //       setError("Failed to fetch academic information. Please try again.");
// // //       console.error(err);
// // //     }
// // //   };

// // //   const fetchSubjects = async () => {
// // //     try {
// // //       const data = await tutorService.getSubjectsForTutor();
// // //       setSubjects(data);
// // //     } catch (err) {
// // //       setError("Failed to fetch subjects. Please try again.");
// // //       console.error(err);
// // //     }
// // //   };

// // //   const fetchKuppi = async () => {
// // //     try {
// // //       setLoading(true);
// // //       const kuppi = await tutorService.getKuppiById(id);

// // //       setFormData({
// // //         title: kuppi.title,
// // //         description: kuppi.description,
// // //         price: kuppi.price,
// // //         subjectId: kuppi.subject.id,
// // //       });

// // //       if (kuppi.contents && kuppi.contents.length > 0) {
// // //         const initialContents = kuppi.contents.map((content) => ({
// // //           type: content.type,
// // //           title: content.title,
// // //           url: content.url || "",
// // //           textDescription: content.textDescription || "",
// // //         }));
// // //         setContents(initialContents);
// // //       }
// // //     } catch (err) {
// // //       setError("Failed to fetch Kuppi details. Please try again.");
// // //       console.error(err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       [name]: value,
// // //     }));
// // //   };

// // //   const handleContentChange = (index, field, value) => {
// // //     const updatedContents = [...contents];
// // //     updatedContents[index][field] = value;
// // //     setContents(updatedContents);
// // //   };

// // //   const addContent = () => {
// // //     setContents([
// // //       ...contents,
// // //       { type: "VIDEO", title: "", url: "", textDescription: "" },
// // //     ]);
// // //   };

// // //   const removeContent = (index) => {
// // //     if (contents.length > 1) {
// // //       const updatedContents = contents.filter((_, i) => i !== index);
// // //       setContents(updatedContents);
// // //     }
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setError("");
// // //     setLoading(true);

// // //     try {
// // //       const kuppiData = {
// // //         ...formData,
// // //         contents: contents,
// // //       };

// // //       if (isEditing) {
// // //         await tutorService.updateKuppi(id, kuppiData);
// // //       } else {
// // //         await tutorService.createKuppi(kuppiData);
// // //       }

// // //       setSuccess(true);
// // //       setTimeout(() => {
// // //         navigate("/tutor/dashboard");
// // //       }, 2000);
// // //     } catch (err) {
// // //       setError(
// // //         err.response?.data?.message || "Failed to save Kuppi. Please try again."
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
// // //               {isEditing ? "Kuppi Updated!" : "Kuppi Created!"}
// // //             </h2>
// // //             <p className="mt-2 text-sm text-gray-600">
// // //               Your Kuppi has been {isEditing ? "updated" : "created"} and will
// // //               be reviewed by an admin.
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // //         {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
// // //       </h1>

// // //       <div className="bg-white shadow-md rounded-lg p-6">
// // //         {error && (
// // //           <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
// // //             {error}
// // //           </div>
// // //         )}

// // //         {academicInfo && (
// // //           <div className="bg-blue-50 p-4 rounded-md mb-6">
// // //             <h3 className="text-lg font-medium text-blue-800 mb-2">
// // //               Your Academic Information
// // //             </h3>
// // //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
// // //               <div>
// // //                 <span className="text-sm font-medium text-blue-700">
// // //                   University:
// // //                 </span>
// // //                 <p className="text-blue-900">{academicInfo.university.name}</p>
// // //               </div>
// // //               <div>
// // //                 <span className="text-sm font-medium text-blue-700">
// // //                   Department:
// // //                 </span>
// // //                 <p className="text-blue-900">{academicInfo.department.name}</p>
// // //               </div>
// // //               <div>
// // //                 <span className="text-sm font-medium text-blue-700">
// // //                   Degree:
// // //                 </span>
// // //                 <p className="text-blue-900">{academicInfo.degree.name}</p>
// // //               </div>
// // //               <div>
// // //                 <span className="text-sm font-medium text-blue-700">
// // //                   Academic Year:
// // //                 </span>
// // //                 <p className="text-blue-900">{academicInfo.academicYear}</p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         )}

// // //         <form onSubmit={handleSubmit}>
// // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // //             <div>
// // //               <label
// // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // //                 htmlFor="title"
// // //               >
// // //                 Title
// // //               </label>
// // //               <input
// // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                 id="title"
// // //                 name="title"
// // //                 type="text"
// // //                 placeholder="Kuppi Title"
// // //                 value={formData.title}
// // //                 onChange={handleChange}
// // //                 required
// // //               />
// // //             </div>

// // //             <div>
// // //               <label
// // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // //                 htmlFor="price"
// // //               >
// // //                 Price (LKR)
// // //               </label>
// // //               <input
// // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                 id="price"
// // //                 name="price"
// // //                 type="number"
// // //                 step="0.01"
// // //                 placeholder="Price"
// // //                 value={formData.price}
// // //                 onChange={handleChange}
// // //                 required
// // //               />
// // //             </div>
// // //           </div>

// // //           <div className="mb-6">
// // //             <label
// // //               className="block text-gray-700 text-sm font-bold mb-2"
// // //               htmlFor="description"
// // //             >
// // //               Description
// // //             </label>
// // //             <textarea
// // //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //               id="description"
// // //               name="description"
// // //               rows="4"
// // //               placeholder="Kuppi Description"
// // //               value={formData.description}
// // //               onChange={handleChange}
// // //               required
// // //             />
// // //           </div>

// // //           <div className="mb-6">
// // //             <label
// // //               className="block text-gray-700 text-sm font-bold mb-2"
// // //               htmlFor="subjectId"
// // //             >
// // //               Subject
// // //             </label>
// // //             <select
// // //               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //               id="subjectId"
// // //               name="subjectId"
// // //               value={formData.subjectId}
// // //               onChange={handleChange}
// // //               required
// // //             >
// // //               <option value="">Select Subject</option>
// // //               {subjects.map((subject) => (
// // //                 <option key={subject.id} value={subject.id}>
// // //                   {subject.name}
// // //                 </option>
// // //               ))}
// // //             </select>
// // //           </div>

// // //           <div className="mb-6">
// // //             <h3 className="text-lg font-semibold text-gray-700 mb-4">
// // //               Kuppi Content
// // //             </h3>

// // //             {contents.map((content, index) => (
// // //               <div key={index} className="border rounded-lg p-4 mb-4">
// // //                 <div className="flex justify-between items-center mb-4">
// // //                   <h4 className="text-md font-medium text-gray-700">
// // //                     Content Item {index + 1}
// // //                   </h4>
// // //                   {contents.length > 1 && (
// // //                     <button
// // //                       type="button"
// // //                       className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm"
// // //                       onClick={() => removeContent(index)}
// // //                     >
// // //                       Remove
// // //                     </button>
// // //                   )}
// // //                 </div>

// // //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
// // //                   <div>
// // //                     <label
// // //                       className="block text-gray-700 text-sm font-bold mb-2"
// // //                       htmlFor={`type-${index}`}
// // //                     >
// // //                       Content Type
// // //                     </label>
// // //                     <select
// // //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                       id={`type-${index}`}
// // //                       value={content.type}
// // //                       onChange={(e) =>
// // //                         handleContentChange(index, "type", e.target.value)
// // //                       }
// // //                       required
// // //                     >
// // //                       <option value="VIDEO">YouTube Video</option>
// // //                       <option value="DOCUMENT">Text Document</option>
// // //                     </select>
// // //                   </div>

// // //                   <div>
// // //                     <label
// // //                       className="block text-gray-700 text-sm font-bold mb-2"
// // //                       htmlFor={`title-${index}`}
// // //                     >
// // //                       Title
// // //                     </label>
// // //                     <input
// // //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                       id={`title-${index}`}
// // //                       type="text"
// // //                       placeholder="Content Title"
// // //                       value={content.title}
// // //                       onChange={(e) =>
// // //                         handleContentChange(index, "title", e.target.value)
// // //                       }
// // //                       required
// // //                     />
// // //                   </div>
// // //                 </div>

// // //                 {content.type === "VIDEO" ? (
// // //                   <div className="mb-4">
// // //                     <label
// // //                       className="block text-gray-700 text-sm font-bold mb-2"
// // //                       htmlFor={`url-${index}`}
// // //                     >
// // //                       YouTube URL
// // //                     </label>
// // //                     <input
// // //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                       id={`url-${index}`}
// // //                       type="url"
// // //                       placeholder="https://www.youtube.com/watch?v=..."
// // //                       value={content.url}
// // //                       onChange={(e) =>
// // //                         handleContentChange(index, "url", e.target.value)
// // //                       }
// // //                       required
// // //                     />
// // //                   </div>
// // //                 ) : (
// // //                   <div className="mb-4">
// // //                     <label
// // //                       className="block text-gray-700 text-sm font-bold mb-2"
// // //                       htmlFor={`textDescription-${index}`}
// // //                     >
// // //                       Document Content
// // //                     </label>
// // //                     <textarea
// // //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                       id={`textDescription-${index}`}
// // //                       rows="6"
// // //                       placeholder="Enter your document content here..."
// // //                       value={content.textDescription}
// // //                       onChange={(e) =>
// // //                         handleContentChange(
// // //                           index,
// // //                           "textDescription",
// // //                           e.target.value
// // //                         )
// // //                       }
// // //                       required
// // //                     />
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             ))}

// // //             <button
// // //               type="button"
// // //               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
// // //               onClick={addContent}
// // //             >
// // //               Add Content
// // //             </button>
// // //           </div>

// // //           <div className="flex justify-end">
// // //             <button
// // //               type="button"
// // //               className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// // //               onClick={() => navigate("/tutor/dashboard")}
// // //             >
// // //               Cancel
// // //             </button>
// // //             <button
// // //               type="submit"
// // //               disabled={loading}
// // //               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
// // //             >
// // //               {loading
// // //                 ? "Saving..."
// // //                 : isEditing
// // //                 ? "Update Kuppi"
// // //                 : "Create Kuppi"}
// // //             </button>
// // //           </div>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default KuppiForm;

// // // src/pages/KuppiForm.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import { useAuth } from "../utils/AuthContext";
// // import tutorService from "../services/tutorService";
// // import authService from "../services/authService";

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
// //     subjectId: "",
// //   });

// //   const [contents, setContents] = useState([
// //     { type: "VIDEO", title: "", url: "", textDescription: "" },
// //   ]);

// //   const [academicInfo, setAcademicInfo] = useState(null);
// //   const [subjects, setSubjects] = useState([]);

// //   useEffect(() => {
// //     console.log("[KuppiForm] Component mounted / id changed →", id);
// //     console.log("[KuppiForm] Current logged-in user:", user);

// //     fetchAcademicInfo();

// //     if (isEditing) {
// //       console.log(
// //         "[KuppiForm] Editing existing Kuppi → fetching data for ID:",
// //         id
// //       );
// //       fetchKuppi();
// //     }

// //     // Cleanup log when component unmounts (helps detect StrictMode double-mount)
// //     return () => {
// //       console.log("[KuppiForm] Component unmounting");
// //     };
// //   }, [id]);

// //   useEffect(() => {
// //     console.log("[KuppiForm] academicInfo changed →", academicInfo);

// //     if (academicInfo) {
// //       console.log(
// //         "[KuppiForm] academicInfo is available → triggering subjects fetch"
// //       );
// //       fetchSubjects();
// //     } else {
// //       console.log("[KuppiForm] academicInfo is still null → waiting...");
// //     }
// //   }, [academicInfo]);

// //   const fetchAcademicInfo = async () => {
// //     console.count("[fetchAcademicInfo] called");
// //     try {
// //       const data = await authService.getTutorAcademicInfo();
// //       console.log("[fetchAcademicInfo] SUCCESS - received data:", data);
// //       setAcademicInfo(data);
// //     } catch (err) {
// //       console.error("[fetchAcademicInfo] ERROR:", err);
// //       if (err.response) {
// //         console.error("   → HTTP Status:", err.response.status);
// //         console.error("   → Response data:", err.response.data);
// //         console.error("   → Headers:", err.response.headers);
// //       } else if (err.request) {
// //         console.error(
// //           "   → No response received - network issue?",
// //           err.request
// //         );
// //       } else {
// //         console.error("   → Setup error:", err.message);
// //       }
// //       setError("Failed to fetch academic information. Please try again.");
// //     }
// //   };

// //   const fetchSubjects = async () => {
// //     console.count("[fetchSubjects] called");
// //     try {
// //       const data = await tutorService.getSubjectsForTutor();
// //       console.log("[fetchSubjects] SUCCESS - received subjects:", data);
// //       setSubjects(data || []);
// //     } catch (err) {
// //       console.error("[fetchSubjects] ERROR:", err);
// //       if (err.response) {
// //         console.error("   → HTTP Status:", err.response.status);
// //         console.error("   → Response data:", err.response.data);
// //         console.error("   → Full response:", err.response);
// //       }
// //       setError("Failed to fetch subjects. Please try again.");
// //     }
// //   };

// //   const fetchKuppi = async () => {
// //     console.log("[fetchKuppi] Starting - ID:", id);
// //     try {
// //       setLoading(true);
// //       const kuppi = await tutorService.getKuppiById(id);
// //       console.log("[fetchKuppi] SUCCESS - loaded kuppi:", kuppi);

// //       setFormData({
// //         title: kuppi.title || "",
// //         description: kuppi.description || "",
// //         price: kuppi.price || "",
// //         subjectId: kuppi.subject?.id || "",
// //       });

// //       if (kuppi.contents && kuppi.contents.length > 0) {
// //         console.log("[fetchKuppi] Found contents:", kuppi.contents.length);
// //         const initialContents = kuppi.contents.map((content) => ({
// //           type: content.type || "VIDEO",
// //           title: content.title || "",
// //           url: content.url || "",
// //           textDescription: content.textDescription || "",
// //         }));
// //         setContents(initialContents);
// //       }
// //     } catch (err) {
// //       console.error("[fetchKuppi] ERROR:", err);
// //       setError("Failed to fetch Kuppi details. Please try again.");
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

// //   const addContent = () => {
// //     setContents([
// //       ...contents,
// //       { type: "VIDEO", title: "", url: "", textDescription: "" },
// //     ]);
// //   };

// //   const removeContent = (index) => {
// //     if (contents.length > 1) {
// //       const updatedContents = contents.filter((_, i) => i !== index);
// //       setContents(updatedContents);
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
// //         console.log("[handleSubmit] Updating Kuppi", id);
// //         await tutorService.updateKuppi(id, kuppiData);
// //       } else {
// //         console.log("[handleSubmit] Creating new Kuppi");
// //         await tutorService.createKuppi(kuppiData);
// //       }

// //       setSuccess(true);
// //       setTimeout(() => {
// //         navigate("/tutor/dashboard");
// //       }, 2000);
// //     } catch (err) {
// //       console.error("[handleSubmit] ERROR:", err);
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

// //       {/* Debug status line */}
// //       <div style={{ marginBottom: 16, fontSize: "0.95rem", color: "#555" }}>
// //         Debug: Subjects: {subjects.length} loaded | Academic info:{" "}
// //         {academicInfo ? "loaded" : "not loaded yet"}
// //       </div>

// //       <div className="bg-white shadow-md rounded-lg p-6">
// //         {error && (
// //           <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 mb-6">
// //             {error}
// //           </div>
// //         )}

// //         {academicInfo && (
// //           <div className="bg-blue-50 p-4 rounded-md mb-6">
// //             <h3 className="text-lg font-medium text-blue-800 mb-2">
// //               Your Academic Information
// //             </h3>
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
// //               <div>
// //                 <span className="text-sm font-medium text-blue-700">
// //                   University:
// //                 </span>
// //                 <p className="text-blue-900">
// //                   {academicInfo.university?.name || "—"}
// //                 </p>
// //               </div>
// //               <div>
// //                 <span className="text-sm font-medium text-blue-700">
// //                   Department:
// //                 </span>
// //                 <p className="text-blue-900">
// //                   {academicInfo.department?.name || "—"}
// //                 </p>
// //               </div>
// //               <div>
// //                 <span className="text-sm font-medium text-blue-700">
// //                   Degree:
// //                 </span>
// //                 <p className="text-blue-900">
// //                   {academicInfo.degree?.name || "—"}
// //                 </p>
// //               </div>
// //               <div>
// //                 <span className="text-sm font-medium text-blue-700">
// //                   Academic Year:
// //                 </span>
// //                 <p className="text-blue-900">
// //                   {academicInfo.academicYear || "—"}
// //                 </p>
// //               </div>
// //             </div>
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
// //             >
// //               <option value="">Select Subject</option>
// //               {subjects.length === 0 && (
// //                 <option disabled>No subjects available</option>
// //               )}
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
// //                       <option value="VIDEO">YouTube Video</option>
// //                       <option value="DOCUMENT">Text Document</option>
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

// //                 {content.type === "VIDEO" ? (
// //                   <div className="mb-4">
// //                     <label
// //                       className="block text-gray-700 text-sm font-bold mb-2"
// //                       htmlFor={`url-${index}`}
// //                     >
// //                       YouTube URL
// //                     </label>
// //                     <input
// //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                       id={`url-${index}`}
// //                       type="url"
// //                       placeholder="https://www.youtube.com/watch?v=..."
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
// //                       htmlFor={`textDescription-${index}`}
// //                     >
// //                       Document Content
// //                     </label>
// //                     <textarea
// //                       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                       id={`textDescription-${index}`}
// //                       rows="6"
// //                       placeholder="Enter your document content here..."
// //                       value={content.textDescription}
// //                       onChange={(e) =>
// //                         handleContentChange(
// //                           index,
// //                           "textDescription",
// //                           e.target.value
// //                         )
// //                       }
// //                       required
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

//   const [loading, setLoading] = useState(true);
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
//     const initializeForm = async () => {
//       try {
//         // Always fetch academic info
//         const academicData = await authService.getTutorAcademicInfo();
//         setAcademicInfo(academicData);

//         // If editing → fetch Kuppi data
//         if (isEditing) {
//           const kuppiData = await tutorService.getKuppiById(id);

//           setFormData({
//             title: kuppiData.title || "",
//             description: kuppiData.description || "",
//             price: kuppiData.price?.toString() || "",
//             subjectId: kuppiData.subject?.id?.toString() || "",
//           });

//           // Properly load existing contents
//           if (
//             kuppiData.contents &&
//             Array.isArray(kuppiData.contents) &&
//             kuppiData.contents.length > 0
//           ) {
//             const loadedContents = kuppiData.contents.map((c) => ({
//               type: c.type || "VIDEO",
//               title: c.title || "",
//               url: c.url || "",
//               textDescription: c.textDescription || "",
//             }));
//             setContents(loadedContents);
//           }
//         }
//       } catch (err) {
//         console.error("Initialization error:", err);
//         setError("Failed to load form data. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     initializeForm();
//   }, [id, isEditing]);

//   useEffect(() => {
//     if (academicInfo) {
//       const fetchSubjects = async () => {
//         try {
//           const subjectData = await tutorService.getSubjectsForTutor();
//           setSubjects(subjectData || []);
//         } catch (err) {
//           console.error("Subjects fetch error:", err);
//         }
//       };
//       fetchSubjects();
//     }
//   }, [academicInfo]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleContentChange = (index, field, value) => {
//     const updated = [...contents];
//     updated[index] = { ...updated[index], [field]: value };
//     setContents(updated);
//   };

//   const addContent = () => {
//     setContents([
//       ...contents,
//       { type: "VIDEO", title: "", url: "", textDescription: "" },
//     ]);
//   };

//   const removeContent = (index) => {
//     if (contents.length > 1) {
//       setContents(contents.filter((_, i) => i !== index));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const payload = {
//         ...formData,
//         contents: contents.map((c) => ({
//           ...c,
//           type: c.type, // ensure it's sent as string
//         })),
//       };

//       if (isEditing) {
//         await tutorService.updateKuppi(id, payload);
//       } else {
//         await tutorService.createKuppi(payload);
//       }

//       setSuccess(true);
//       setTimeout(() => navigate("/tutor/dashboard"), 1500);
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to save Kuppi");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (success) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="bg-white p-10 rounded-xl shadow-xl text-center max-w-md w-full">
//           <svg
//             className="w-20 h-20 text-green-500 mx-auto mb-6"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d="M5 13l4 4L19 7"
//             />
//           </svg>
//           <h2 className="text-3xl font-bold text-gray-800 mb-4">
//             {isEditing ? "Kuppi Updated!" : "Kuppi Created!"}
//           </h2>
//           <p className="text-gray-600 mb-8">
//             Your Kuppi has been successfully {isEditing ? "updated" : "created"}
//             .
//           </p>
//           <button
//             onClick={() => navigate("/tutor/dashboard")}
//             className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition"
//           >
//             Go to Dashboard
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-8 max-w-4xl">
//       <h1 className="text-4xl font-bold text-gray-900 mb-8">
//         {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
//       </h1>

//       {error && (
//         <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 text-red-700 rounded-lg">
//           {error}
//         </div>
//       )}

//       {academicInfo && (
//         <div className="bg-blue-50 p-6 rounded-xl mb-8">
//           <h3 className="text-xl font-semibold text-blue-800 mb-4">
//             Your Academic Profile
//           </h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <div>
//               <span className="font-medium text-blue-700">University:</span>
//               <p>{academicInfo.university?.name || "—"}</p>
//             </div>
//             <div>
//               <span className="font-medium text-blue-700">Department:</span>
//               <p>{academicInfo.department?.name || "—"}</p>
//             </div>
//             <div>
//               <span className="font-medium text-blue-700">Degree:</span>
//               <p>{academicInfo.degree?.name || "—"}</p>
//             </div>
//             <div>
//               <span className="font-medium text-blue-700">Academic Year:</span>
//               <p>{academicInfo.academicYear || "—"}</p>
//             </div>
//           </div>
//         </div>
//       )}

//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-xl rounded-xl p-8"
//       >
//         {/* Basic Info */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Title *
//             </label>
//             <input
//               type="text"
//               name="title"
//               value={formData.title}
//               onChange={handleChange}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Enter Kuppi title"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Price (LKR) *
//             </label>
//             <input
//               type="number"
//               name="price"
//               step="0.01"
//               value={formData.price}
//               onChange={handleChange}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Enter price"
//             />
//           </div>
//         </div>

//         <div className="mb-8">
//           <label className="block text-gray-700 font-medium mb-2">
//             Description *
//           </label>
//           <textarea
//             name="description"
//             rows="5"
//             value={formData.description}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             placeholder="Describe your Kuppi..."
//           />
//         </div>

//         <div className="mb-8">
//           <label className="block text-gray-700 font-medium mb-2">
//             Subject *
//           </label>
//           <select
//             name="subjectId"
//             value={formData.subjectId}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           >
//             <option value="">Select Subject</option>
//             {subjects.map((sub) => (
//               <option key={sub.id} value={sub.id}>
//                 {sub.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Contents Section */}
//         <div className="mb-10">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-2xl font-bold text-gray-900">Contents</h2>
//             <button
//               type="button"
//               onClick={addContent}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
//             >
//               + Add Content
//             </button>
//           </div>

//           {contents.map((content, index) => (
//             <div
//               key={index}
//               className="border border-gray-200 rounded-xl p-6 mb-6 bg-gray-50"
//             >
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-xl font-semibold text-gray-800">
//                   Content #{index + 1}
//                 </h3>
//                 {contents.length > 1 && (
//                   <button
//                     type="button"
//                     onClick={() => removeContent(index)}
//                     className="text-red-600 hover:text-red-800 font-medium"
//                   >
//                     Remove
//                   </button>
//                 )}
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">
//                     Type
//                   </label>
//                   <select
//                     value={content.type}
//                     onChange={(e) =>
//                       handleContentChange(index, "type", e.target.value)
//                     }
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="VIDEO">YouTube Video</option>
//                     <option value="DOCUMENT">Text Document</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">
//                     Title
//                   </label>
//                   <input
//                     type="text"
//                     value={content.title}
//                     onChange={(e) =>
//                       handleContentChange(index, "title", e.target.value)
//                     }
//                     required
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                     placeholder="Content title"
//                   />
//                 </div>
//               </div>

//               {content.type === "VIDEO" ? (
//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">
//                     YouTube URL
//                   </label>
//                   <input
//                     type="url"
//                     value={content.url}
//                     onChange={(e) =>
//                       handleContentChange(index, "url", e.target.value)
//                     }
//                     required
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                     placeholder="https://www.youtube.com/watch?v=..."
//                   />
//                 </div>
//               ) : (
//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">
//                     Document Content
//                   </label>
//                   <textarea
//                     rows="6"
//                     value={content.textDescription}
//                     onChange={(e) =>
//                       handleContentChange(
//                         index,
//                         "textDescription",
//                         e.target.value
//                       )
//                     }
//                     required
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                     placeholder="Write or paste your document content here..."
//                   />
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-end gap-4">
//           <button
//             type="button"
//             onClick={() => navigate("/tutor/dashboard")}
//             className="px-8 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition"
//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`px-8 py-3 text-white font-medium rounded-lg transition ${
//               loading
//                 ? "bg-blue-400 cursor-not-allowed"
//                 : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {loading
//               ? "Saving..."
//               : isEditing
//               ? "Update Kuppi"
//               : "Create Kuppi"}
//           </button>
//         </div>
//       </form>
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

  const [loading, setLoading] = useState(true);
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

  // 1. Load academic info + Kuppi data (if editing)
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);

        // Always load tutor's academic info first
        const academic = await authService.getTutorAcademicInfo();
        console.log("Academic Info Loaded:", academic);
        setAcademicInfo(academic);

        // If editing, load Kuppi
        if (isEditing && id) {
          console.log(`Fetching Kuppi for edit - ID: ${id}`);
          const kuppi = await tutorService.getKuppiById(id);
          console.log(
            "Full Kuppi data from backend:",
            JSON.stringify(kuppi, null, 2)
          );

          // Set basic fields
          setFormData({
            title: kuppi.title || "",
            description: kuppi.description || "",
            price: kuppi.price ? String(kuppi.price) : "",
            subjectId: kuppi.subject?.id ? String(kuppi.subject.id) : "",
          });

          // Load contents safely
          if (
            kuppi.contents &&
            Array.isArray(kuppi.contents) &&
            kuppi.contents.length > 0
          ) {
            console.log(`Found ${kuppi.contents.length} contents`);
            const loadedContents = kuppi.contents.map((c) => ({
              type: c.type || "VIDEO",
              title: c.title || "",
              url: c.url || "",
              textDescription: c.textDescription || "",
            }));
            setContents(loadedContents);
          } else {
            console.log("No contents found in Kuppi");
          }
        }
      } catch (err) {
        console.error("CRITICAL LOAD ERROR:", err);
        setError("Failed to load Kuppi data. Check console for details.");
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, [id, isEditing]);

  // 2. Load subjects after academic info is ready
  useEffect(() => {
    if (!academicInfo) return;

    const loadSubjects = async () => {
      try {
        const subjectList = await tutorService.getSubjectsForTutor();
        console.log("Subjects loaded:", subjectList);
        setSubjects(subjectList || []);
      } catch (err) {
        console.error("Subjects fetch failed:", err);
      }
    };

    loadSubjects();
  }, [academicInfo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContentChange = (index, field, value) => {
    const updated = [...contents];
    updated[index] = { ...updated[index], [field]: value };
    setContents(updated);
  };

  const addContent = () => {
    setContents([
      ...contents,
      { type: "VIDEO", title: "", url: "", textDescription: "" },
    ]);
  };

  const removeContent = (index) => {
    if (contents.length > 1) {
      setContents(contents.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title || !formData.price || !formData.subjectId) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...formData,
        contents: contents.map((c) => ({
          type: c.type,
          title: c.title.trim(),
          url: c.url?.trim() || "",
          textDescription: c.textDescription?.trim() || "",
        })),
      };

      console.log("Submitting payload:", payload);

      if (isEditing) {
        await tutorService.updateKuppi(id, payload);
      } else {
        await tutorService.createKuppi(payload);
      }

      setSuccess(true);
      setTimeout(() => navigate("/tutor/dashboard"), 1500);
    } catch (err) {
      console.error("Submit error:", err);
      setError(err.response?.data?.message || "Failed to save Kuppi");
    } finally {
      setLoading(false);
    }
  };

  // ── Loading / Success / Error UI ───────────────────────────────────────
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-lg w-full">
          <div className="text-green-500 text-6xl mb-6">✓</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            {isEditing ? "Kuppi Updated Successfully!" : "Kuppi Created!"}
          </h2>
          <p className="text-gray-600 mb-8">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-10">
        {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
      </h1>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 rounded-r-xl text-red-700">
          {error}
        </div>
      )}

      {/* Academic Profile Card */}
      {academicInfo && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl shadow mb-10">
          <h3 className="text-2xl font-bold text-blue-900 mb-6">
            Your Academic Profile
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <span className="font-semibold text-blue-800">University:</span>
              <p className="mt-1 text-gray-800">
                {academicInfo.university?.name || "—"}
              </p>
            </div>
            <div>
              <span className="font-semibold text-blue-800">Department:</span>
              <p className="mt-1 text-gray-800">
                {academicInfo.department?.name || "—"}
              </p>
            </div>
            <div>
              <span className="font-semibold text-blue-800">Degree:</span>
              <p className="mt-1 text-gray-800">
                {academicInfo.degree?.name || "—"}
              </p>
            </div>
            <div>
              <span className="font-semibold text-blue-800">
                Academic Year:
              </span>
              <p className="mt-1 text-gray-800">
                {academicInfo.academicYear || "—"}
              </p>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-2xl p-10"
      >
        {/* Title & Price */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div>
            <label className="block text-gray-800 font-semibold mb-3">
              Title <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              placeholder="Enter attractive Kuppi title"
            />
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-3">
              Price (LKR) <span className="text-red-600">*</span>
            </label>
            <input
              type="number"
              name="price"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              placeholder="Set your price"
            />
          </div>
        </div>

        {/* Description */}
        <div className="mb-10">
          <label className="block text-gray-800 font-semibold mb-3">
            Description <span className="text-red-600">*</span>
          </label>
          <textarea
            name="description"
            rows="6"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            placeholder="Describe what students will learn..."
          />
        </div>

        {/* Subject */}
        <div className="mb-10">
          <label className="block text-gray-800 font-semibold mb-3">
            Subject <span className="text-red-600">*</span>
          </label>
          <select
            name="subjectId"
            value={formData.subjectId}
            onChange={handleChange}
            required
            disabled={subjects.length === 0}
            className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg bg-white"
          >
            <option value="">Select Subject</option>
            {subjects.length === 0 ? (
              <option disabled>Loading subjects...</option>
            ) : (
              subjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))
            )}
          </select>
        </div>

        {/* Contents */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Kuppi Contents</h2>
            <button
              type="button"
              onClick={addContent}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition shadow-md"
            >
              + Add New Content
            </button>
          </div>

          {contents.length === 0 && (
            <p className="text-gray-500 italic text-center py-6">
              No content added yet. Click "Add New Content" to start.
            </p>
          )}

          {contents.map((content, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl p-8 mb-8 bg-gray-50 hover:shadow-lg transition-all"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  Content Item {index + 1}
                </h3>
                {contents.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeContent(index)}
                    className="text-red-600 hover:text-red-800 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Type
                  </label>
                  <select
                    value={content.type}
                    onChange={(e) =>
                      handleContentChange(index, "type", e.target.value)
                    }
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg bg-white"
                  >
                    <option value="VIDEO">YouTube Video</option>
                    <option value="DOCUMENT">Text Document</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Title
                  </label>
                  <input
                    type="text"
                    value={content.title}
                    onChange={(e) =>
                      handleContentChange(index, "title", e.target.value)
                    }
                    required
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
                    placeholder="E.g., Lecture 01 - Introduction"
                  />
                </div>
              </div>

              {content.type === "VIDEO" ? (
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    YouTube Video URL
                  </label>
                  <input
                    type="url"
                    value={content.url}
                    onChange={(e) =>
                      handleContentChange(index, "url", e.target.value)
                    }
                    required
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
                    placeholder="https://www.youtube.com/watch?v=..."
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Document Content
                  </label>
                  <textarea
                    rows="8"
                    value={content.textDescription}
                    onChange={(e) =>
                      handleContentChange(
                        index,
                        "textDescription",
                        e.target.value
                      )
                    }
                    required
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
                    placeholder="Paste your notes, theory, code examples..."
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end pt-8 border-t border-gray-200">
          <button
            type="button"
            onClick={() => navigate("/tutor/dashboard")}
            className="px-10 py-4 bg-gray-700 hover:bg-gray-800 text-white font-semibold rounded-xl transition shadow-md"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className={`px-10 py-4 text-white font-semibold rounded-xl transition shadow-lg ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? (
              <span className="flex items-center">
                <svg
                  className="animate-spin h-5 w-5 mr-3 text-white"
                  viewBox="0 0 24 24"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                </svg>
                Saving...
              </span>
            ) : isEditing ? (
              "Update Kuppi"
            ) : (
              "Create Kuppi"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default KuppiForm;
