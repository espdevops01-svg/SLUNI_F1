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

// //   const [loading, setLoading] = useState(true);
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

// //   // 1. Load academic info + Kuppi data (if editing)
// //   useEffect(() => {
// //     const loadInitialData = async () => {
// //       try {
// //         setLoading(true);

// //         // Always load tutor's academic info first
// //         const academic = await authService.getTutorAcademicInfo();
// //         console.log("Academic Info Loaded:", academic);
// //         setAcademicInfo(academic);

// //         // If editing, load Kuppi
// //         if (isEditing && id) {
// //           console.log(`Fetching Kuppi for edit - ID: ${id}`);
// //           const kuppi = await tutorService.getKuppiById(id);
// //           console.log(
// //             "Full Kuppi data from backend:",
// //             JSON.stringify(kuppi, null, 2)
// //           );

// //           // Set basic fields
// //           setFormData({
// //             title: kuppi.title || "",
// //             description: kuppi.description || "",
// //             price: kuppi.price ? String(kuppi.price) : "",
// //             subjectId: kuppi.subject?.id ? String(kuppi.subject.id) : "",
// //           });

// //           // Load contents safely
// //           if (
// //             kuppi.contents &&
// //             Array.isArray(kuppi.contents) &&
// //             kuppi.contents.length > 0
// //           ) {
// //             console.log(`Found ${kuppi.contents.length} contents`);
// //             const loadedContents = kuppi.contents.map((c) => ({
// //               type: c.type || "VIDEO",
// //               title: c.title || "",
// //               url: c.url || "",
// //               textDescription: c.textDescription || "",
// //             }));
// //             setContents(loadedContents);
// //           } else {
// //             console.log("No contents found in Kuppi");
// //           }
// //         }
// //       } catch (err) {
// //         console.error("CRITICAL LOAD ERROR:", err);
// //         setError("Failed to load Kuppi data. Check console for details.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     loadInitialData();
// //   }, [id, isEditing]);

// //   // 2. Load subjects after academic info is ready
// //   useEffect(() => {
// //     if (!academicInfo) return;

// //     const loadSubjects = async () => {
// //       try {
// //         const subjectList = await tutorService.getSubjectsForTutor();
// //         console.log("Subjects loaded:", subjectList);
// //         setSubjects(subjectList || []);
// //       } catch (err) {
// //         console.error("Subjects fetch failed:", err);
// //       }
// //     };

// //     loadSubjects();
// //   }, [academicInfo]);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleContentChange = (index, field, value) => {
// //     const updated = [...contents];
// //     updated[index] = { ...updated[index], [field]: value };
// //     setContents(updated);
// //   };

// //   const addContent = () => {
// //     setContents([
// //       ...contents,
// //       { type: "VIDEO", title: "", url: "", textDescription: "" },
// //     ]);
// //   };

// //   const removeContent = (index) => {
// //     if (contents.length > 1) {
// //       setContents(contents.filter((_, i) => i !== index));
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");

// //     if (!formData.title || !formData.price || !formData.subjectId) {
// //       setError("Please fill all required fields");
// //       return;
// //     }

// //     setLoading(true);

// //     try {
// //       const payload = {
// //         ...formData,
// //         contents: contents.map((c) => ({
// //           type: c.type,
// //           title: c.title.trim(),
// //           url: c.url?.trim() || "",
// //           textDescription: c.textDescription?.trim() || "",
// //         })),
// //       };

// //       console.log("Submitting payload:", payload);

// //       if (isEditing) {
// //         await tutorService.updateKuppi(id, payload);
// //       } else {
// //         await tutorService.createKuppi(payload);
// //       }

// //       setSuccess(true);
// //       setTimeout(() => navigate("/tutor/dashboard"), 1500);
// //     } catch (err) {
// //       console.error("Submit error:", err);
// //       setError(err.response?.data?.message || "Failed to save Kuppi");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // ── Loading / Success / Error UI ───────────────────────────────────────
// //   if (loading) {
// //     return (
// //       <div className="flex justify-center items-center h-screen">
// //         <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
// //       </div>
// //     );
// //   }

// //   if (success) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-gray-50">
// //         <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-lg w-full">
// //           <div className="text-green-500 text-6xl mb-6">✓</div>
// //           <h2 className="text-3xl font-bold text-gray-800 mb-4">
// //             {isEditing ? "Kuppi Updated Successfully!" : "Kuppi Created!"}
// //           </h2>
// //           <p className="text-gray-600 mb-8">Redirecting to dashboard...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="container mx-auto px-4 py-10 max-w-4xl">
// //       <h1 className="text-4xl font-extrabold text-gray-900 mb-10">
// //         {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
// //       </h1>

// //       {error && (
// //         <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 rounded-r-xl text-red-700">
// //           {error}
// //         </div>
// //       )}

// //       {/* Academic Profile Card */}
// //       {academicInfo && (
// //         <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl shadow mb-10">
// //           <h3 className="text-2xl font-bold text-blue-900 mb-6">
// //             Your Academic Profile
// //           </h3>
// //           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
// //             <div>
// //               <span className="font-semibold text-blue-800">University:</span>
// //               <p className="mt-1 text-gray-800">
// //                 {academicInfo.university?.name || "—"}
// //               </p>
// //             </div>
// //             <div>
// //               <span className="font-semibold text-blue-800">Department:</span>
// //               <p className="mt-1 text-gray-800">
// //                 {academicInfo.department?.name || "—"}
// //               </p>
// //             </div>
// //             <div>
// //               <span className="font-semibold text-blue-800">Degree:</span>
// //               <p className="mt-1 text-gray-800">
// //                 {academicInfo.degree?.name || "—"}
// //               </p>
// //             </div>
// //             <div>
// //               <span className="font-semibold text-blue-800">
// //                 Academic Year:
// //               </span>
// //               <p className="mt-1 text-gray-800">
// //                 {academicInfo.academicYear || "—"}
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       <form
// //         onSubmit={handleSubmit}
// //         className="bg-white rounded-2xl shadow-2xl p-10"
// //       >
// //         {/* Title & Price */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
// //           <div>
// //             <label className="block text-gray-800 font-semibold mb-3">
// //               Title <span className="text-red-600">*</span>
// //             </label>
// //             <input
// //               type="text"
// //               name="title"
// //               value={formData.title}
// //               onChange={handleChange}
// //               required
// //               className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
// //               placeholder="Enter attractive Kuppi title"
// //             />
// //           </div>

// //           <div>
// //             <label className="block text-gray-800 font-semibold mb-3">
// //               Price (LKR) <span className="text-red-600">*</span>
// //             </label>
// //             <input
// //               type="number"
// //               name="price"
// //               step="0.01"
// //               min="0"
// //               value={formData.price}
// //               onChange={handleChange}
// //               required
// //               className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
// //               placeholder="Set your price"
// //             />
// //           </div>
// //         </div>

// //         {/* Description */}
// //         <div className="mb-10">
// //           <label className="block text-gray-800 font-semibold mb-3">
// //             Description <span className="text-red-600">*</span>
// //           </label>
// //           <textarea
// //             name="description"
// //             rows="6"
// //             value={formData.description}
// //             onChange={handleChange}
// //             required
// //             className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
// //             placeholder="Describe what students will learn..."
// //           />
// //         </div>

// //         {/* Subject */}
// //         <div className="mb-10">
// //           <label className="block text-gray-800 font-semibold mb-3">
// //             Subject <span className="text-red-600">*</span>
// //           </label>
// //           <select
// //             name="subjectId"
// //             value={formData.subjectId}
// //             onChange={handleChange}
// //             required
// //             disabled={subjects.length === 0}
// //             className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg bg-white"
// //           >
// //             <option value="">Select Subject</option>
// //             {subjects.length === 0 ? (
// //               <option disabled>Loading subjects...</option>
// //             ) : (
// //               subjects.map((sub) => (
// //                 <option key={sub.id} value={sub.id}>
// //                   {sub.name}
// //                 </option>
// //               ))
// //             )}
// //           </select>
// //         </div>

// //         {/* Contents */}
// //         <div className="mb-12">
// //           <div className="flex justify-between items-center mb-6">
// //             <h2 className="text-2xl font-bold text-gray-900">Kuppi Contents</h2>
// //             <button
// //               type="button"
// //               onClick={addContent}
// //               className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition shadow-md"
// //             >
// //               + Add New Content
// //             </button>
// //           </div>

// //           {contents.length === 0 && (
// //             <p className="text-gray-500 italic text-center py-6">
// //               No content added yet. Click "Add New Content" to start.
// //             </p>
// //           )}

// //           {contents.map((content, index) => (
// //             <div
// //               key={index}
// //               className="border border-gray-200 rounded-2xl p-8 mb-8 bg-gray-50 hover:shadow-lg transition-all"
// //             >
// //               <div className="flex justify-between items-center mb-6">
// //                 <h3 className="text-xl font-bold text-gray-800">
// //                   Content Item {index + 1}
// //                 </h3>
// //                 {contents.length > 1 && (
// //                   <button
// //                     type="button"
// //                     onClick={() => removeContent(index)}
// //                     className="text-red-600 hover:text-red-800 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition"
// //                   >
// //                     Remove
// //                   </button>
// //                 )}
// //               </div>

// //               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
// //                 <div>
// //                   <label className="block text-gray-700 font-semibold mb-3">
// //                     Type
// //                   </label>
// //                   <select
// //                     value={content.type}
// //                     onChange={(e) =>
// //                       handleContentChange(index, "type", e.target.value)
// //                     }
// //                     className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg bg-white"
// //                   >
// //                     <option value="VIDEO">YouTube Video</option>
// //                     <option value="DOCUMENT">Text Document</option>
// //                   </select>
// //                 </div>

// //                 <div>
// //                   <label className="block text-gray-700 font-semibold mb-3">
// //                     Title
// //                   </label>
// //                   <input
// //                     type="text"
// //                     value={content.title}
// //                     onChange={(e) =>
// //                       handleContentChange(index, "title", e.target.value)
// //                     }
// //                     required
// //                     className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
// //                     placeholder="E.g., Lecture 01 - Introduction"
// //                   />
// //                 </div>
// //               </div>

// //               {content.type === "VIDEO" ? (
// //                 <div>
// //                   <label className="block text-gray-700 font-semibold mb-3">
// //                     YouTube Video URL
// //                   </label>
// //                   <input
// //                     type="url"
// //                     value={content.url}
// //                     onChange={(e) =>
// //                       handleContentChange(index, "url", e.target.value)
// //                     }
// //                     required
// //                     className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
// //                     placeholder="https://www.youtube.com/watch?v=..."
// //                   />
// //                 </div>
// //               ) : (
// //                 <div>
// //                   <label className="block text-gray-700 font-semibold mb-3">
// //                     Document Content
// //                   </label>
// //                   <textarea
// //                     rows="8"
// //                     value={content.textDescription}
// //                     onChange={(e) =>
// //                       handleContentChange(
// //                         index,
// //                         "textDescription",
// //                         e.target.value
// //                       )
// //                     }
// //                     required
// //                     className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
// //                     placeholder="Paste your notes, theory, code examples..."
// //                   />
// //                 </div>
// //               )}
// //             </div>
// //           ))}
// //         </div>

// //         {/* Buttons */}
// //         <div className="flex flex-col sm:flex-row gap-4 justify-end pt-8 border-t border-gray-200">
// //           <button
// //             type="button"
// //             onClick={() => navigate("/tutor/dashboard")}
// //             className="px-10 py-4 bg-gray-700 hover:bg-gray-800 text-white font-semibold rounded-xl transition shadow-md"
// //           >
// //             Cancel
// //           </button>

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className={`px-10 py-4 text-white font-semibold rounded-xl transition shadow-lg ${
// //               loading
// //                 ? "bg-blue-400 cursor-not-allowed"
// //                 : "bg-blue-600 hover:bg-blue-700"
// //             }`}
// //           >
// //             {loading ? (
// //               <span className="flex items-center">
// //                 <svg
// //                   className="animate-spin h-5 w-5 mr-3 text-white"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <circle
// //                     cx="12"
// //                     cy="12"
// //                     r="10"
// //                     stroke="currentColor"
// //                     strokeWidth="4"
// //                     fill="none"
// //                   />
// //                 </svg>
// //                 Saving...
// //               </span>
// //             ) : isEditing ? (
// //               "Update Kuppi"
// //             ) : (
// //               "Create Kuppi"
// //             )}
// //           </button>
// //         </div>
// //       </form>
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
//     imageUrl: "", // Add imageUrl field
//   });
//   const [contents, setContents] = useState([
//     { type: "VIDEO", title: "", url: "", textDescription: "" },
//   ]);
//   const [academicInfo, setAcademicInfo] = useState(null);
//   const [subjects, setSubjects] = useState([]);

//   // State for image upload
//   const [kuppiImage, setKuppiImage] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");

//   // 1. Load academic info + Kuppi data (if editing)
//   useEffect(() => {
//     const loadInitialData = async () => {
//       try {
//         setLoading(true);
//         // Always load tutor's academic info first
//         const academic = await authService.getTutorAcademicInfo();
//         console.log("Academic Info Loaded:", academic);
//         setAcademicInfo(academic);

//         // If editing, load Kuppi
//         if (isEditing && id) {
//           console.log(`Fetching Kuppi for edit - ID: ${id}`);
//           const kuppi = await tutorService.getKuppiById(id);
//           console.log(
//             "Full Kuppi data from backend:",
//             JSON.stringify(kuppi, null, 2),
//           );

//           // Set basic fields
//           setFormData({
//             title: kuppi.title || "",
//             description: kuppi.description || "",
//             price: kuppi.price ? String(kuppi.price) : "",
//             subjectId: kuppi.subject?.id ? String(kuppi.subject.id) : "",
//             imageUrl: kuppi.imageUrl || "", // Add imageUrl
//           });

//           // Set image preview if exists
//           setImagePreview(kuppi.imageUrl || "");

//           // Load contents safely
//           if (
//             kuppi.contents &&
//             Array.isArray(kuppi.contents) &&
//             kuppi.contents.length > 0
//           ) {
//             console.log(`Found ${kuppi.contents.length} contents`);
//             const loadedContents = kuppi.contents.map((c) => ({
//               type: c.type || "VIDEO",
//               title: c.title || "",
//               url: c.url || "",
//               textDescription: c.textDescription || "",
//             }));
//             setContents(loadedContents);
//           } else {
//             console.log("No contents found in Kuppi");
//           }
//         }
//       } catch (err) {
//         console.error("CRITICAL LOAD ERROR:", err);
//         setError("Failed to load Kuppi data. Check console for details.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadInitialData();
//   }, [id, isEditing]);

//   // 2. Load subjects after academic info is ready
//   useEffect(() => {
//     if (!academicInfo) return;
//     const loadSubjects = async () => {
//       try {
//         const subjectList = await tutorService.getSubjectsForTutor();
//         console.log("Subjects loaded:", subjectList);
//         setSubjects(subjectList || []);
//       } catch (err) {
//         console.error("Subjects fetch failed:", err);
//       }
//     };
//     loadSubjects();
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

//   // Add image handling functions
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setKuppiImage(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImagePreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     if (!formData.title || !formData.price || !formData.subjectId) {
//       setError("Please fill all required fields");
//       return;
//     }
//     setLoading(true);
//     try {
//       const payload = {
//         ...formData,
//         contents: contents.map((c) => ({
//           type: c.type,
//           title: c.title.trim(),
//           url: c.url?.trim() || "",
//           textDescription: c.textDescription?.trim() || "",
//         })),
//       };
//       console.log("Submitting payload:", payload);

//       if (isEditing) {
//         await tutorService.updateKuppi(id, payload, kuppiImage);
//       } else {
//         await tutorService.createKuppi(payload, kuppiImage);
//       }

//       setSuccess(true);
//       setTimeout(() => navigate("/tutor/dashboard"), 1500);
//     } catch (err) {
//       console.error("Submit error:", err);
//       setError(err.response?.data?.message || "Failed to save Kuppi");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ── Loading / Success / Error UI ───────────────────────────────────────
//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
//       </div>
//     );
//   }

//   if (success) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-lg w-full">
//           <div className="text-green-500 text-6xl mb-6">✓</div>
//           <h2 className="text-3xl font-bold text-gray-800 mb-4">
//             {isEditing ? "Kuppi Updated Successfully!" : "Kuppi Created!"}
//           </h2>
//           <p className="text-gray-600 mb-8">Redirecting to dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-10 max-w-4xl">
//       <h1 className="text-4xl font-extrabold text-gray-900 mb-10">
//         {isEditing ? "Edit Kuppi" : "Create New Kuppi"}
//       </h1>
//       {error && (
//         <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 rounded-r-xl text-red-700">
//           {error}
//         </div>
//       )}

//       {/* Academic Profile Card */}
//       {academicInfo && (
//         <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl shadow mb-10">
//           <h3 className="text-2xl font-bold text-blue-900 mb-6">
//             Your Academic Profile
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//             <div>
//               <span className="font-semibold text-blue-800">University:</span>
//               <p className="mt-1 text-gray-800">
//                 {academicInfo.university?.name || "—"}
//               </p>
//             </div>
//             <div>
//               <span className="font-semibold text-blue-800">Department:</span>
//               <p className="mt-1 text-gray-800">
//                 {academicInfo.department?.name || "—"}
//               </p>
//             </div>
//             <div>
//               <span className="font-semibold text-blue-800">Degree:</span>
//               <p className="mt-1 text-gray-800">
//                 {academicInfo.degree?.name || "—"}
//               </p>
//             </div>
//             <div>
//               <span className="font-semibold text-blue-800">
//                 Academic Year:
//               </span>
//               <p className="mt-1 text-gray-800">
//                 {academicInfo.academicYear || "—"}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       <form
//         onSubmit={handleSubmit}
//         className="bg-white rounded-2xl shadow-2xl p-10"
//       >
//         {/* Title & Price */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
//           <div>
//             <label className="block text-gray-800 font-semibold mb-3">
//               Title <span className="text-red-600">*</span>
//             </label>
//             <input
//               type="text"
//               name="title"
//               value={formData.title}
//               onChange={handleChange}
//               required
//               className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
//               placeholder="Enter attractive Kuppi title"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-800 font-semibold mb-3">
//               Price (LKR) <span className="text-red-600">*</span>
//             </label>
//             <input
//               type="number"
//               name="price"
//               step="0.01"
//               min="0"
//               value={formData.price}
//               onChange={handleChange}
//               required
//               className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
//               placeholder="Set your price"
//             />
//           </div>
//         </div>

//         {/* Description */}
//         <div className="mb-10">
//           <label className="block text-gray-800 font-semibold mb-3">
//             Description <span className="text-red-600">*</span>
//           </label>
//           <textarea
//             name="description"
//             rows="6"
//             value={formData.description}
//             onChange={handleChange}
//             required
//             className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
//             placeholder="Describe what students will learn..."
//           />
//         </div>

//         {/* Kuppi Cover Image */}
//         <div className="mb-10">
//           <label className="block text-gray-800 font-semibold mb-3">
//             Kuppi Cover Image
//           </label>
//           <div className="flex items-center space-x-4">
//             <div className="flex-shrink-0">
//               {imagePreview ? (
//                 <img
//                   src={imagePreview}
//                   alt="Kuppi cover"
//                   className="h-32 w-32 object-cover rounded-lg"
//                 />
//               ) : (
//                 <div className="h-32 w-32 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
//                   <svg
//                     className="h-12 w-12"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
//                     />
//                   </svg>
//                 </div>
//               )}
//             </div>
//             <div className="flex-1">
//               <label className="cursor-pointer">
//                 <span className="mt-2 block w-full text-sm font-medium text-gray-900">
//                   Click to upload or drag and drop
//                 </span>
//                 <span className="mt-1 block text-xs text-gray-500">
//                   PNG, JPG, GIF up to 10MB
//                 </span>
//                 <input
//                   type="file"
//                   className="hidden"
//                   accept="image/*"
//                   onChange={handleImageChange}
//                 />
//               </label>
//             </div>
//           </div>
//         </div>

//         {/* Subject */}
//         <div className="mb-10">
//           <label className="block text-gray-800 font-semibold mb-3">
//             Subject <span className="text-red-600">*</span>
//           </label>
//           <select
//             name="subjectId"
//             value={formData.subjectId}
//             onChange={handleChange}
//             required
//             disabled={subjects.length === 0}
//             className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg bg-white"
//           >
//             <option value="">Select Subject</option>
//             {subjects.length === 0 ? (
//               <option disabled>Loading subjects...</option>
//             ) : (
//               subjects.map((sub) => (
//                 <option key={sub.id} value={sub.id}>
//                   {sub.name}
//                 </option>
//               ))
//             )}
//           </select>
//         </div>

//         {/* Contents */}
//         <div className="mb-12">
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold text-gray-900">Kuppi Contents</h2>
//             <button
//               type="button"
//               onClick={addContent}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition shadow-md"
//             >
//               + Add New Content
//             </button>
//           </div>
//           {contents.length === 0 && (
//             <p className="text-gray-500 italic text-center py-6">
//               No content added yet. Click "Add New Content" to start.
//             </p>
//           )}
//           {contents.map((content, index) => (
//             <div
//               key={index}
//               className="border border-gray-200 rounded-2xl p-8 mb-8 bg-gray-50 hover:shadow-lg transition-all"
//             >
//               <div className="flex justify-between items-center mb-6">
//                 <h3 className="text-xl font-bold text-gray-800">
//                   Content Item {index + 1}
//                 </h3>
//                 {contents.length > 1 && (
//                   <button
//                     type="button"
//                     onClick={() => removeContent(index)}
//                     className="text-red-600 hover:text-red-800 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition"
//                   >
//                     Remove
//                   </button>
//                 )}
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-3">
//                     Type
//                   </label>
//                   <select
//                     value={content.type}
//                     onChange={(e) =>
//                       handleContentChange(index, "type", e.target.value)
//                     }
//                     className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg bg-white"
//                   >
//                     <option value="VIDEO">YouTube Video</option>
//                     <option value="DOCUMENT">Text Document</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-3">
//                     Title
//                   </label>
//                   <input
//                     type="text"
//                     value={content.title}
//                     onChange={(e) =>
//                       handleContentChange(index, "title", e.target.value)
//                     }
//                     required
//                     className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
//                     placeholder="E.g., Lecture 01 - Introduction"
//                   />
//                 </div>
//               </div>
//               {content.type === "VIDEO" ? (
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-3">
//                     YouTube Video URL
//                   </label>
//                   <input
//                     type="url"
//                     value={content.url}
//                     onChange={(e) =>
//                       handleContentChange(index, "url", e.target.value)
//                     }
//                     required
//                     className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
//                     placeholder="https://www.youtube.com/watch?v=..."
//                   />
//                 </div>
//               ) : (
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-3">
//                     Document Content
//                   </label>
//                   <textarea
//                     rows="8"
//                     value={content.textDescription}
//                     onChange={(e) =>
//                       handleContentChange(
//                         index,
//                         "textDescription",
//                         e.target.value,
//                       )
//                     }
//                     required
//                     className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 text-lg"
//                     placeholder="Paste your notes, theory, code examples..."
//                   />
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Buttons */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-end pt-8 border-t border-gray-200">
//           <button
//             type="button"
//             onClick={() => navigate("/tutor/dashboard")}
//             className="px-10 py-4 bg-gray-700 hover:bg-gray-800 text-white font-semibold rounded-xl transition shadow-md"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             disabled={loading}
//             className={`px-10 py-4 text-white font-semibold rounded-xl transition shadow-lg ${
//               loading
//                 ? "bg-blue-400 cursor-not-allowed"
//                 : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {loading ? (
//               <span className="flex items-center">
//                 <svg
//                   className="animate-spin h-5 w-5 mr-3 text-white"
//                   viewBox="0 0 24 24"
//                 >
//                   <circle
//                     cx="12"
//                     cy="12"
//                     r="10"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                     fill="none"
//                   />
//                 </svg>
//                 Saving...
//               </span>
//             ) : isEditing ? (
//               "Update Kuppi"
//             ) : (
//               "Create Kuppi"
//             )}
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
    imageUrl: "",
  });

  const [contents, setContents] = useState([
    { type: "VIDEO", title: "", url: "", textDescription: "" },
  ]);

  const [academicInfo, setAcademicInfo] = useState(null);
  const [subjects, setSubjects] = useState([]);

  // Image upload states
  const [kuppiImage, setKuppiImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  // 1. Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);

        // Load tutor's academic info
        const academic = await authService.getTutorAcademicInfo();
        setAcademicInfo(academic);

        // Load subjects
        const subjectList = await tutorService.getSubjectsForTutor();
        setSubjects(subjectList || []);

        // If editing, load Kuppi
        if (isEditing && id) {
          const kuppi = await tutorService.getKuppiById(id);

          setFormData({
            title: kuppi.title || "",
            description: kuppi.description || "",
            price: kuppi.price ? String(kuppi.price) : "",
            subjectId: kuppi.subject?.id ? String(kuppi.subject.id) : "",
            imageUrl: kuppi.imageUrl || "",
          });

          setImagePreview(kuppi.imageUrl || "");

          if (kuppi.contents?.length > 0) {
            setContents(
              kuppi.contents.map((c) => ({
                type: c.type || "VIDEO",
                title: c.title || "",
                url: c.url || "",
                textDescription: c.textDescription || "",
              })),
            );
          }
        }
      } catch (err) {
        console.error("Load error:", err);
        setError("Failed to load data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadInitialData();
  }, [id, isEditing]);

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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setKuppiImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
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

      if (isEditing) {
        await tutorService.updateKuppi(id, payload, kuppiImage);
      } else {
        await tutorService.createKuppi(payload, kuppiImage);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-600"></div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg p-12 rounded-3xl shadow-2xl text-center max-w-lg mx-auto border border-gray-200/50 dark:border-gray-700/50">
          <div className="text-green-500 text-7xl mb-6">✓</div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {isEditing ? "Kuppi Updated!" : "Kuppi Created!"}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Redirecting to dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-12 text-center">
          {isEditing ? "Edit Your Kuppi" : "Create New Kuppi"}
        </h1>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-6 mb-10 rounded-2xl text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Academic Profile Card */}
        {academicInfo && (
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl p-8 mb-12 shadow-xl border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Your Academic Profile
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-gray-700 dark:text-gray-300">
              <div>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  University:
                </span>
                <p className="mt-1">{academicInfo.university?.name || "—"}</p>
              </div>
              <div>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  Department:
                </span>
                <p className="mt-1">{academicInfo.department?.name || "—"}</p>
              </div>
              <div>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  Degree:
                </span>
                <p className="mt-1">{academicInfo.degree?.name || "—"}</p>
              </div>
              <div>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  Academic Year:
                </span>
                <p className="mt-1">{academicInfo.academicYear || "—"}</p>
              </div>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-gray-200/50 dark:border-gray-700/50"
        >
          {/* Title & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div>
              <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-3">
                Title <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Enter an attractive Kuppi title"
              />
            </div>
            <div>
              <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-3">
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
                className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Set your price"
              />
            </div>
          </div>

          {/* Description */}
          <div className="mb-10">
            <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-3">
              Description <span className="text-red-600">*</span>
            </label>
            <textarea
              name="description"
              rows="6"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Describe what students will learn in this Kuppi..."
            />
          </div>

          {/* Cover Image */}
          <div className="mb-12">
            <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-3">
              Kuppi Cover Image
            </label>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Kuppi cover preview"
                    className="h-40 w-64 object-cover rounded-2xl shadow-md"
                  />
                ) : (
                  <div className="h-40 w-64 bg-gray-200 dark:bg-gray-700 rounded-2xl flex items-center justify-center text-gray-500 dark:text-gray-400">
                    <svg
                      className="h-16 w-16"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                )}
              </div>
              <label className="cursor-pointer w-full md:w-auto">
                <span className="block px-6 py-4 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-2xl font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800/50 transition">
                  {imagePreview ? "Change Image" : "Upload Cover Image"}
                </span>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  PNG, JPG, GIF up to 10MB
                </p>
              </label>
            </div>
          </div>

          {/* Subject */}
          <div className="mb-12">
            <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-3">
              Subject <span className="text-red-600">*</span>
            </label>
            <select
              name="subjectId"
              value={formData.subjectId}
              onChange={handleChange}
              required
              disabled={subjects.length === 0}
              className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select Subject</option>
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

          {/* Contents */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Kuppi Contents
              </h2>
              <button
                type="button"
                onClick={addContent}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                         text-white px-8 py-4 rounded-2xl font-bold shadow-lg transition-all duration-300"
              >
                + Add New Content
              </button>
            </div>

            {contents.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 italic text-center py-10 text-lg">
                No content added yet. Click "Add New Content" to start.
              </p>
            )}

            {contents.map((content, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700/30 rounded-3xl p-8 mb-10 shadow-inner border border-gray-200 dark:border-gray-600"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Content Item {index + 1}
                  </h3>
                  {contents.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeContent(index)}
                      className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium px-6 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/30 transition"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                      Type
                    </label>
                    <select
                      value={content.type}
                      onChange={(e) =>
                        handleContentChange(index, "type", e.target.value)
                      }
                      className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="VIDEO">YouTube Video</option>
                      <option value="DOCUMENT">Text/Document</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                      Title
                    </label>
                    <input
                      type="text"
                      value={content.title}
                      onChange={(e) =>
                        handleContentChange(index, "title", e.target.value)
                      }
                      required
                      className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="e.g., Lecture 01 - Introduction"
                    />
                  </div>
                </div>

                {content.type === "VIDEO" ? (
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                      YouTube Video URL
                    </label>
                    <input
                      type="url"
                      value={content.url}
                      onChange={(e) =>
                        handleContentChange(index, "url", e.target.value)
                      }
                      required
                      className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="https://www.youtube.com/watch?v=..."
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                      Document Content
                    </label>
                    <textarea
                      rows="10"
                      value={content.textDescription}
                      onChange={(e) =>
                        handleContentChange(
                          index,
                          "textDescription",
                          e.target.value,
                        )
                      }
                      required
                      className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-indigo-500 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Paste your notes, theory, code examples..."
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-end pt-10 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={() => navigate("/tutor/dashboard")}
              className="px-12 py-5 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-2xl transition shadow-lg text-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-12 py-5 text-white font-bold rounded-2xl shadow-xl transition-all duration-300 text-lg ${
                loading
                  ? "bg-indigo-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              }`}
            >
              {loading ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin h-6 w-6 mr-3 text-white"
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
    </div>
  );
};

export default KuppiForm;
