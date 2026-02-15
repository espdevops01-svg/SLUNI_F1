// // // // src/pages/MasterData.js
// // // import React, { useState, useEffect } from "react";
// // // import { adminService } from "../services/adminService";

// // // const MasterData = () => {
// // //   const [activeTab, setActiveTab] = useState("universities");
// // //   const [data, setData] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");
// // //   const [showForm, setShowForm] = useState(false);
// // //   const [editingItem, setEditingItem] = useState(null);
// // //   const [formData, setFormData] = useState({});
// // //   const [rejectionReason, setRejectionReason] = useState("");
// // //   const [showRejectionForm, setShowRejectionForm] = useState(false);
// // //   const [rejectionItemId, setRejectionItemId] = useState(null);
// // //   const [rejectionType, setRejectionType] = useState("");

// // //   // State for related data
// // //   const [universities, setUniversities] = useState([]);
// // //   const [departments, setDepartments] = useState([]);
// // //   const [degrees, setDegrees] = useState([]);
// // //   const [academicYears, setAcademicYears] = useState([]);

// // //   // Fetch data based on active tab
// // //   useEffect(() => {
// // //     fetchData();
// // //     // Fetch related data when needed
// // //     if (
// // //       activeTab === "departments" ||
// // //       activeTab === "degrees" ||
// // //       activeTab === "academicYears" ||
// // //       activeTab === "subjects"
// // //     ) {
// // //       fetchUniversities();
// // //     }
// // //     if (
// // //       activeTab === "degrees" ||
// // //       activeTab === "academicYears" ||
// // //       activeTab === "subjects"
// // //     ) {
// // //       fetchDepartments();
// // //     }
// // //     if (activeTab === "academicYears" || activeTab === "subjects") {
// // //       fetchDegrees();
// // //     }
// // //     if (activeTab === "subjects") {
// // //       fetchAcademicYears();
// // //     }
// // //   }, [activeTab]);

// // //   const fetchData = async () => {
// // //     setLoading(true);
// // //     setError("");
// // //     try {
// // //       let result;
// // //       switch (activeTab) {
// // //         case "universities":
// // //           result = await adminService.getAllUniversities();
// // //           break;
// // //         case "departments":
// // //           result = await adminService.getAllDepartments();
// // //           break;
// // //         case "degrees":
// // //           result = await adminService.getAllDegrees();
// // //           break;
// // //         case "academicYears":
// // //           result = await adminService.getAllAcademicYears();
// // //           break;
// // //         case "subjects":
// // //           result = await adminService.getAllSubjects();
// // //           break;
// // //         case "tutors":
// // //           result = await adminService.getPendingTutors();
// // //           break;
// // //         case "kuppis":
// // //           result = await adminService.getPendingKuppis();
// // //           break;
// // //         case "withdrawals":
// // //           result = await adminService.getPendingWithdrawals();
// // //           break;
// // //         default:
// // //           result = [];
// // //       }

// // //       // Ensure result is an array before setting state
// // //       if (Array.isArray(result)) {
// // //         setData(result);
// // //       } else if (result && result.data && Array.isArray(result.data)) {
// // //         setData(result.data);
// // //       } else if (result && typeof result === "object") {
// // //         // Check if it's an object with a property that contains an array
// // //         const possibleArrayKeys = ["data", "content", "items", "results"];
// // //         let foundArray = null;

// // //         for (const key of possibleArrayKeys) {
// // //           if (result[key] && Array.isArray(result[key])) {
// // //             foundArray = result[key];
// // //             break;
// // //           }
// // //         }

// // //         if (foundArray) {
// // //           setData(foundArray);
// // //         } else {
// // //           console.error("Unexpected response structure:", result);
// // //           setData([]);
// // //         }
// // //       } else {
// // //         console.error("Response is not an array:", result);
// // //         setData([]);
// // //       }
// // //     } catch (err) {
// // //       setError("Failed to fetch data. Please try again.");
// // //       console.error(err);
// // //       setData([]); // Set to empty array on error to prevent map errors
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // Functions to fetch related data
// // //   const fetchUniversities = async () => {
// // //     try {
// // //       const result = await adminService.getAllUniversities();
// // //       setUniversities(Array.isArray(result) ? result : []);
// // //     } catch (err) {
// // //       console.error("Failed to fetch universities:", err);
// // //       setUniversities([]);
// // //     }
// // //   };

// // //   const fetchDepartments = async () => {
// // //     try {
// // //       const result = await adminService.getAllDepartments();
// // //       setDepartments(Array.isArray(result) ? result : []);
// // //     } catch (err) {
// // //       console.error("Failed to fetch departments:", err);
// // //       setDepartments([]);
// // //     }
// // //   };

// // //   const fetchDegrees = async () => {
// // //     try {
// // //       const result = await adminService.getAllDegrees();
// // //       setDegrees(Array.isArray(result) ? result : []);
// // //     } catch (err) {
// // //       console.error("Failed to fetch degrees:", err);
// // //       setDegrees([]);
// // //     }
// // //   };

// // //   const fetchAcademicYears = async () => {
// // //     try {
// // //       const result = await adminService.getAllAcademicYears();
// // //       setAcademicYears(Array.isArray(result) ? result : []);
// // //     } catch (err) {
// // //       console.error("Failed to fetch academic years:", err);
// // //       setAcademicYears([]);
// // //     }
// // //   };

// // //   const handleAdd = () => {
// // //     setEditingItem(null);
// // //     setFormData(getEmptyFormData());
// // //     setShowForm(true);
// // //   };

// // //   const handleEdit = (item) => {
// // //     setEditingItem(item);
// // //     setFormData(item);
// // //     setShowForm(true);
// // //   };

// // //   const handleDelete = async (id) => {
// // //     if (window.confirm("Are you sure you want to delete this item?")) {
// // //       try {
// // //         switch (activeTab) {
// // //           case "universities":
// // //             await adminService.deleteUniversity(id);
// // //             break;
// // //           case "departments":
// // //             await adminService.deleteDepartment(id);
// // //             break;
// // //           case "degrees":
// // //             await adminService.deleteDegree(id);
// // //             break;
// // //           case "academicYears":
// // //             await adminService.deleteAcademicYear(id);
// // //             break;
// // //           case "subjects":
// // //             await adminService.deleteSubject(id);
// // //             break;
// // //           default:
// // //             break;
// // //         }
// // //         fetchData();
// // //       } catch (err) {
// // //         setError("Failed to delete item. Please try again.");
// // //       }
// // //     }
// // //   };

// // //   const handleVerifyTutor = async (id) => {
// // //     try {
// // //       await adminService.verifyTutor(id);
// // //       fetchData();
// // //     } catch (err) {
// // //       setError("Failed to verify tutor. Please try again.");
// // //     }
// // //   };

// // //   const handleRejectTutor = async (id) => {
// // //     if (
// // //       window.confirm("Are you sure you want to reject this tutor application?")
// // //     ) {
// // //       try {
// // //         await adminService.rejectTutor(id);
// // //         fetchData();
// // //       } catch (err) {
// // //         setError("Failed to reject tutor. Please try again.");
// // //       }
// // //     }
// // //   };

// // //   const handleApproveKuppi = async (id) => {
// // //     try {
// // //       await adminService.approveKuppi(id);
// // //       fetchData();
// // //     } catch (err) {
// // //       setError("Failed to approve kuppi. Please try again.");
// // //     }
// // //   };

// // //   const handleRejectKuppi = async (id) => {
// // //     setRejectionItemId(id);
// // //     setRejectionType("kuppi");
// // //     setShowRejectionForm(true);
// // //   };

// // //   const handleApproveWithdrawal = async (id) => {
// // //     try {
// // //       await adminService.approveWithdrawal(id);
// // //       fetchData();
// // //     } catch (err) {
// // //       setError("Failed to approve withdrawal. Please try again.");
// // //     }
// // //   };

// // //   const handleRejectWithdrawal = async (id) => {
// // //     setRejectionItemId(id);
// // //     setRejectionType("withdrawal");
// // //     setShowRejectionForm(true);
// // //   };

// // //   const handleRejectionSubmit = async () => {
// // //     try {
// // //       if (rejectionType === "kuppi") {
// // //         await adminService.rejectKuppi(rejectionItemId, rejectionReason);
// // //       } else if (rejectionType === "withdrawal") {
// // //         await adminService.rejectWithdrawal(rejectionItemId, rejectionReason);
// // //       }
// // //       setShowRejectionForm(false);
// // //       setRejectionReason("");
// // //       setRejectionItemId(null);
// // //       setRejectionType("");
// // //       fetchData();
// // //     } catch (err) {
// // //       setError("Failed to process rejection. Please try again.");
// // //     }
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       if (editingItem) {
// // //         // Update existing item
// // //         switch (activeTab) {
// // //           case "universities":
// // //             await adminService.updateUniversity(editingItem.id, formData);
// // //             break;
// // //           case "departments":
// // //             await adminService.updateDepartment(editingItem.id, formData);
// // //             break;
// // //           case "degrees":
// // //             await adminService.updateDegree(editingItem.id, formData);
// // //             break;
// // //           case "academicYears":
// // //             await adminService.updateAcademicYear(editingItem.id, formData);
// // //             break;
// // //           case "subjects":
// // //             await adminService.updateSubject(editingItem.id, formData);
// // //             break;
// // //           default:
// // //             break;
// // //         }
// // //       } else {
// // //         // Create new item
// // //         switch (activeTab) {
// // //           case "universities":
// // //             await adminService.createUniversity(formData);
// // //             break;
// // //           case "departments":
// // //             await adminService.createDepartment(formData);
// // //             break;
// // //           case "degrees":
// // //             await adminService.createDegree(formData);
// // //             break;
// // //           case "academicYears":
// // //             await adminService.createAcademicYear(formData);
// // //             break;
// // //           case "subjects":
// // //             await adminService.createSubject(formData);
// // //             break;
// // //           default:
// // //             break;
// // //         }
// // //       }
// // //       setShowForm(false);
// // //       fetchData();
// // //     } catch (err) {
// // //       setError("Failed to save item. Please try again.");
// // //     }
// // //   };

// // //   const getEmptyFormData = () => {
// // //     switch (activeTab) {
// // //       case "universities":
// // //         return { name: "", description: "", location: "" };
// // //       case "departments":
// // //         return { name: "", description: "", universityId: "" };
// // //       case "degrees":
// // //         return { name: "", description: "", departmentId: "", duration: "" };
// // //       case "academicYears":
// // //         return { year: "", degreeId: "" };
// // //       case "subjects":
// // //         return {
// // //           name: "",
// // //           subjectCode: "",
// // //           description: "",
// // //           degreeId: "",
// // //           departmentId: "",
// // //           academicYear: "",
// // //         };
// // //       default:
// // //         return {};
// // //     }
// // //   };

// // //   const renderForm = () => {
// // //     if (!showForm) return null;

// // //     return (
// // //       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// // //         <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// // //           <h3 className="text-lg font-bold text-gray-900 mb-4">
// // //             {editingItem
// // //               ? `Edit ${activeTab.slice(0, -1)}`
// // //               : `Add New ${activeTab.slice(0, -1)}`}
// // //           </h3>
// // //           <form onSubmit={handleSubmit}>
// // //             {/* Form fields for each entity type */}
// // //             {activeTab === "universities" && (
// // //               <>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="name"
// // //                   >
// // //                     Name
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="name"
// // //                     type="text"
// // //                     placeholder="University Name"
// // //                     value={formData.name || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, name: e.target.value })
// // //                     }
// // //                     required
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="description"
// // //                   >
// // //                     Description
// // //                   </label>
// // //                   <textarea
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="description"
// // //                     placeholder="Description"
// // //                     value={formData.description || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, description: e.target.value })
// // //                     }
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="location"
// // //                   >
// // //                     Location
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="location"
// // //                     type="text"
// // //                     placeholder="Location"
// // //                     value={formData.location || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, location: e.target.value })
// // //                     }
// // //                   />
// // //                 </div>
// // //               </>
// // //             )}

// // //             {activeTab === "departments" && (
// // //               <>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="name"
// // //                   >
// // //                     Name
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="name"
// // //                     type="text"
// // //                     placeholder="Department Name"
// // //                     value={formData.name || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, name: e.target.value })
// // //                     }
// // //                     required
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="description"
// // //                   >
// // //                     Description
// // //                   </label>
// // //                   <textarea
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="description"
// // //                     placeholder="Description"
// // //                     value={formData.description || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, description: e.target.value })
// // //                     }
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="universityId"
// // //                   >
// // //                     University
// // //                   </label>
// // //                   <select
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="universityId"
// // //                     value={formData.universityId || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, universityId: e.target.value })
// // //                     }
// // //                     required
// // //                   >
// // //                     <option value="">Select University</option>
// // //                     {universities.map((university) => (
// // //                       <option key={university.id} value={university.id}>
// // //                         {university.name}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 </div>
// // //               </>
// // //             )}

// // //             {activeTab === "degrees" && (
// // //               <>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="name"
// // //                   >
// // //                     Name
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="name"
// // //                     type="text"
// // //                     placeholder="Degree Name"
// // //                     value={formData.name || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, name: e.target.value })
// // //                     }
// // //                     required
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="description"
// // //                   >
// // //                     Description
// // //                   </label>
// // //                   <textarea
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="description"
// // //                     placeholder="Description"
// // //                     value={formData.description || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, description: e.target.value })
// // //                     }
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="departmentId"
// // //                   >
// // //                     Department
// // //                   </label>
// // //                   <select
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="departmentId"
// // //                     value={formData.departmentId || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, departmentId: e.target.value })
// // //                     }
// // //                     required
// // //                   >
// // //                     <option value="">Select Department</option>
// // //                     {departments.map((department) => (
// // //                       <option key={department.id} value={department.id}>
// // //                         {department.name}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="duration"
// // //                   >
// // //                     Duration (years)
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="duration"
// // //                     type="number"
// // //                     placeholder="Duration in years"
// // //                     value={formData.duration || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, duration: e.target.value })
// // //                     }
// // //                   />
// // //                 </div>
// // //               </>
// // //             )}

// // //             {activeTab === "academicYears" && (
// // //               <>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="year"
// // //                   >
// // //                     Year
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="year"
// // //                     type="number"
// // //                     placeholder="Academic Year"
// // //                     value={formData.year || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, year: e.target.value })
// // //                     }
// // //                     required
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="degreeId"
// // //                   >
// // //                     Degree
// // //                   </label>
// // //                   <select
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="degreeId"
// // //                     value={formData.degreeId || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, degreeId: e.target.value })
// // //                     }
// // //                     required
// // //                   >
// // //                     <option value="">Select Degree</option>
// // //                     {degrees.map((degree) => (
// // //                       <option key={degree.id} value={degree.id}>
// // //                         {degree.name}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 </div>
// // //               </>
// // //             )}

// // //             {activeTab === "subjects" && (
// // //               <>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="name"
// // //                   >
// // //                     Name
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="name"
// // //                     type="text"
// // //                     placeholder="Subject Name"
// // //                     value={formData.name || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, name: e.target.value })
// // //                     }
// // //                     required
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="subjectCode"
// // //                   >
// // //                     Subject Code
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="subjectCode"
// // //                     type="text"
// // //                     placeholder="Subject Code"
// // //                     value={formData.subjectCode || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, subjectCode: e.target.value })
// // //                     }
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="description"
// // //                   >
// // //                     Description
// // //                   </label>
// // //                   <textarea
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="description"
// // //                     placeholder="Description"
// // //                     value={formData.description || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, description: e.target.value })
// // //                     }
// // //                   />
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="degreeId"
// // //                   >
// // //                     Degree
// // //                   </label>
// // //                   <select
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="degreeId"
// // //                     value={formData.degreeId || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, degreeId: e.target.value })
// // //                     }
// // //                     required
// // //                   >
// // //                     <option value="">Select Degree</option>
// // //                     {degrees.map((degree) => (
// // //                       <option key={degree.id} value={degree.id}>
// // //                         {degree.name}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="departmentId"
// // //                   >
// // //                     Department
// // //                   </label>
// // //                   <select
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="departmentId"
// // //                     value={formData.departmentId || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, departmentId: e.target.value })
// // //                     }
// // //                   >
// // //                     <option value="">Select Department</option>
// // //                     {departments.map((department) => (
// // //                       <option key={department.id} value={department.id}>
// // //                         {department.name}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label
// // //                     className="block text-gray-700 text-sm font-bold mb-2"
// // //                     htmlFor="academicYear"
// // //                   >
// // //                     Academic Year
// // //                   </label>
// // //                   <input
// // //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                     id="academicYear"
// // //                     type="number"
// // //                     placeholder="Academic Year"
// // //                     value={formData.academicYear || ""}
// // //                     onChange={(e) =>
// // //                       setFormData({ ...formData, academicYear: e.target.value })
// // //                     }
// // //                     required
// // //                   />
// // //                 </div>
// // //               </>
// // //             )}

// // //             <div className="flex justify-end">
// // //               <button
// // //                 type="button"
// // //                 className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// // //                 onClick={() => setShowForm(false)}
// // //               >
// // //                 Cancel
// // //               </button>
// // //               <button
// // //                 type="submit"
// // //                 className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// // //               >
// // //                 {editingItem ? "Update" : "Create"}
// // //               </button>
// // //             </div>
// // //           </form>
// // //         </div>
// // //       </div>
// // //     );
// // //   };

// // //   const renderTable = () => {
// // //     if (loading) {
// // //       return (
// // //         <div className="flex justify-center items-center h-64">
// // //           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
// // //         </div>
// // //       );
// // //     }

// // //     if (error) {
// // //       return <div className="text-red-500">{error}</div>;
// // //     }

// // //     if (!data || data.length === 0) {
// // //       return <div className="text-gray-500">No data found</div>;
// // //     }

// // //     return (
// // //       <div className="overflow-x-auto">
// // //         <table className="min-w-full bg-white">
// // //           <thead className="bg-gray-800 text-white">
// // //             <tr>
// // //               {activeTab === "universities" && (
// // //                 <>
// // //                   <th className="w-1/3 px-4 py-2">Name</th>
// // //                   <th className="w-1/3 px-4 py-2">Location</th>
// // //                   <th className="w-1/3 px-4 py-2">Actions</th>
// // //                 </>
// // //               )}
// // //               {activeTab === "departments" && (
// // //                 <>
// // //                   <th className="w-1/3 px-4 py-2">Name</th>
// // //                   <th className="w-1/3 px-4 py-2">University</th>
// // //                   <th className="w-1/3 px-4 py-2">Actions</th>
// // //                 </>
// // //               )}
// // //               {activeTab === "degrees" && (
// // //                 <>
// // //                   <th className="w-1/4 px-4 py-2">Name</th>
// // //                   <th className="w-1/4 px-4 py-2">Department</th>
// // //                   <th className="w-1/4 px-4 py-2">Duration</th>
// // //                   <th className="w-1/4 px-4 py-2">Actions</th>
// // //                 </>
// // //               )}
// // //               {activeTab === "academicYears" && (
// // //                 <>
// // //                   <th className="w-1/3 px-4 py-2">Year</th>
// // //                   <th className="w-1/3 px-4 py-2">Degree</th>
// // //                   <th className="w-1/3 px-4 py-2">Actions</th>
// // //                 </>
// // //               )}
// // //               {activeTab === "subjects" && (
// // //                 <>
// // //                   <th className="w-1/5 px-4 py-2">Name</th>
// // //                   <th className="w-1/5 px-4 py-2">Code</th>
// // //                   <th className="w-1/5 px-4 py-2">Degree</th>
// // //                   <th className="w-1/5 px-4 py-2">Year</th>
// // //                   <th className="w-1/5 px-4 py-2">Actions</th>
// // //                 </>
// // //               )}
// // //               {activeTab === "tutors" && (
// // //                 <>
// // //                   <th className="w-1/4 px-4 py-2">Name</th>
// // //                   <th className="w-1/4 px-4 py-2">Email</th>
// // //                   <th className="w-1/4 px-4 py-2">Qualifications</th>
// // //                   <th className="w-1/4 px-4 py-2">Actions</th>
// // //                 </>
// // //               )}
// // //               {activeTab === "kuppis" && (
// // //                 <>
// // //                   <th className="w-1/4 px-4 py-2">Title</th>
// // //                   <th className="w-1/4 px-4 py-2">Tutor</th>
// // //                   <th className="w-1/4 px-4 py-2">Price</th>
// // //                   <th className="w-1/4 px-4 py-2">Actions</th>
// // //                 </>
// // //               )}
// // //               {activeTab === "withdrawals" && (
// // //                 <>
// // //                   <th className="w-1/4 px-4 py-2">Tutor</th>
// // //                   <th className="w-1/4 px-4 py-2">Amount</th>
// // //                   <th className="w-1/4 px-4 py-2">Date</th>
// // //                   <th className="w-1/4 px-4 py-2">Actions</th>
// // //                 </>
// // //               )}
// // //             </tr>
// // //           </thead>
// // //           <tbody className="text-gray-700">
// // //             {data.map((item) => (
// // //               <tr key={item.id} className="bg-gray-100">
// // //                 {activeTab === "universities" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.name}</td>
// // //                     <td className="border px-4 py-2">{item.location}</td>
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleEdit(item)}
// // //                       >
// // //                         Edit
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleDelete(item.id)}
// // //                       >
// // //                         Delete
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )}
// // //                 {activeTab === "departments" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.name}</td>
// // //                     <td className="border px-4 py-2">
// // //                       {item.university?.name}
// // //                     </td>
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleEdit(item)}
// // //                       >
// // //                         Edit
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleDelete(item.id)}
// // //                       >
// // //                         Delete
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )}
// // //                 {activeTab === "degrees" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.name}</td>
// // //                     <td className="border px-4 py-2">
// // //                       {item.department?.name}
// // //                     </td>
// // //                     <td className="border px-4 py-2">{item.duration} years</td>
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleEdit(item)}
// // //                       >
// // //                         Edit
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleDelete(item.id)}
// // //                       >
// // //                         Delete
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )}
// // //                 {activeTab === "academicYears" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.year}</td>
// // //                     <td className="border px-4 py-2">{item.degree?.name}</td>
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleEdit(item)}
// // //                       >
// // //                         Edit
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleDelete(item.id)}
// // //                       >
// // //                         Delete
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )}
// // //                 {activeTab === "subjects" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.name}</td>
// // //                     <td className="border px-4 py-2">{item.subjectCode}</td>
// // //                     <td className="border px-4 py-2">{item.degree?.name}</td>
// // //                     <td className="border px-4 py-2">{item.academicYear}</td>
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleEdit(item)}
// // //                       >
// // //                         Edit
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleDelete(item.id)}
// // //                       >
// // //                         Delete
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )}
// // //                 {activeTab === "tutors" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.fullName}</td>
// // //                     <td className="border px-4 py-2">{item.email}</td>
// // //                     <td className="border px-4 py-2">{item.qualifications}</td>
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleVerifyTutor(item.id)}
// // //                       >
// // //                         Verify
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleRejectTutor(item.id)}
// // //                       >
// // //                         Reject
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )}
// // //                 {/* {activeTab === "kuppis" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.title}</td>
// // //                     <td className="border px-4 py-2">{item.tutor?.fullName}</td>
// // //                     <td className="border px-4 py-2">${item.price}</td>
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleApproveKuppi(item.id)}
// // //                       >
// // //                         Approve
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleRejectKuppi(item.id)}
// // //                       >
// // //                         Reject
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )} */}
// // //                 {activeTab === "kuppis" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.title}</td>
// // //                     <td className="border px-4 py-2">
// // //                       {item.tutorFullName || "N/A"}
// // //                     </td>
// // //                     <td className="border px-4 py-2">{item.price} LKR</td>{" "}
// // //                     {/* also fixed $ → LKR */}
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleApproveKuppi(item.id)}
// // //                       >
// // //                         Approve
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleRejectKuppi(item.id)}
// // //                       >
// // //                         Reject
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )}
// // //                 {activeTab === "withdrawals" && (
// // //                   <>
// // //                     <td className="border px-4 py-2">{item.tutor?.fullName}</td>
// // //                     <td className="border px-4 py-2">${item.amount}</td>
// // //                     <td className="border px-4 py-2">
// // //                       {new Date(item.createdAt).toLocaleDateString()}
// // //                     </td>
// // //                     <td className="border px-4 py-2">
// // //                       <button
// // //                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
// // //                         onClick={() => handleApproveWithdrawal(item.id)}
// // //                       >
// // //                         Approve
// // //                       </button>
// // //                       <button
// // //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// // //                         onClick={() => handleRejectWithdrawal(item.id)}
// // //                       >
// // //                         Reject
// // //                       </button>
// // //                     </td>
// // //                   </>
// // //                 )}
// // //                 {/* Add other entity table rows as needed */}
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     );
// // //   };

// // //   const renderRejectionForm = () => {
// // //     if (!showRejectionForm) return null;

// // //     return (
// // //       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// // //         <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// // //           <h3 className="text-lg font-bold text-gray-900 mb-4">
// // //             Rejection Reason
// // //           </h3>
// // //           <form onSubmit={handleRejectionSubmit}>
// // //             <div className="mb-4">
// // //               <label
// // //                 className="block text-gray-700 text-sm font-bold mb-2"
// // //                 htmlFor="rejectionReason"
// // //               >
// // //                 Please provide a reason for rejection
// // //               </label>
// // //               <textarea
// // //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// // //                 id="rejectionReason"
// // //                 rows="4"
// // //                 placeholder="Reason for rejection"
// // //                 value={rejectionReason}
// // //                 onChange={(e) => setRejectionReason(e.target.value)}
// // //                 required
// // //               />
// // //             </div>
// // //             <div className="flex justify-end">
// // //               <button
// // //                 type="button"
// // //                 className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// // //                 onClick={() => {
// // //                   setShowRejectionForm(false);
// // //                   setRejectionReason("");
// // //                   setRejectionItemId(null);
// // //                   setRejectionType("");
// // //                 }}
// // //               >
// // //                 Cancel
// // //               </button>
// // //               <button
// // //                 type="submit"
// // //                 className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
// // //               >
// // //                 Submit Rejection
// // //               </button>
// // //             </div>
// // //           </form>
// // //         </div>
// // //       </div>
// // //     );
// // //   };

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Panel</h1>

// // //       <div className="flex border-b border-gray-200 mb-6">
// // //         <button
// // //           className={`py-2 px-4 font-medium text-sm ${
// // //             activeTab === "universities"
// // //               ? "border-b-2 border-blue-500 text-blue-600"
// // //               : "text-gray-500 hover:text-gray-700"
// // //           }`}
// // //           onClick={() => setActiveTab("universities")}
// // //         >
// // //           Universities
// // //         </button>
// // //         <button
// // //           className={`py-2 px-4 font-medium text-sm ${
// // //             activeTab === "departments"
// // //               ? "border-b-2 border-blue-500 text-blue-600"
// // //               : "text-gray-500 hover:text-gray-700"
// // //           }`}
// // //           onClick={() => setActiveTab("departments")}
// // //         >
// // //           Departments
// // //         </button>
// // //         <button
// // //           className={`py-2 px-4 font-medium text-sm ${
// // //             activeTab === "degrees"
// // //               ? "border-b-2 border-blue-500 text-blue-600"
// // //               : "text-gray-500 hover:text-gray-700"
// // //           }`}
// // //           onClick={() => setActiveTab("degrees")}
// // //         >
// // //           Degrees
// // //         </button>
// // //         <button
// // //           className={`py-2 px-4 font-medium text-sm ${
// // //             activeTab === "academicYears"
// // //               ? "border-b-2 border-blue-500 text-blue-600"
// // //               : "text-gray-500 hover:text-gray-700"
// // //           }`}
// // //           onClick={() => setActiveTab("academicYears")}
// // //         >
// // //           Academic Years
// // //         </button>
// // //         <button
// // //           className={`py-2 px-4 font-medium text-sm ${
// // //             activeTab === "subjects"
// // //               ? "border-b-2 border-blue-500 text-blue-600"
// // //               : "text-gray-500 hover:text-gray-700"
// // //           }`}
// // //           onClick={() => setActiveTab("subjects")}
// // //         >
// // //           Subjects
// // //         </button>
// // //         <button
// // //           className={`py-2 px-4 font-medium text-sm ${
// // //             activeTab === "tutors"
// // //               ? "border-b-2 border-blue-500 text-blue-600"
// // //               : "text-gray-500 hover:text-gray-700"
// // //           }`}
// // //           onClick={() => setActiveTab("tutors")}
// // //         >
// // //           Tutor Applications
// // //         </button>
// // //         <button
// // //           className={`py-2 px-4 font-medium text-sm ${
// // //             activeTab === "kuppis"
// // //               ? "border-b-2 border-blue-500 text-blue-600"
// // //               : "text-gray-500 hover:text-gray-700"
// // //           }`}
// // //           onClick={() => setActiveTab("kuppis")}
// // //         >
// // //           Pending Kuppis
// // //         </button>
// // //         <button
// // //           className={`py-2 px-4 font-medium text-sm ${
// // //             activeTab === "withdrawals"
// // //               ? "border-b-2 border-blue-500 text-blue-600"
// // //               : "text-gray-500 hover:text-gray-700"
// // //           }`}
// // //           onClick={() => setActiveTab("withdrawals")}
// // //         >
// // //           Pending Withdrawals
// // //         </button>
// // //       </div>

// // //       <div className="mb-4 flex justify-end">
// // //         {activeTab !== "tutors" &&
// // //           activeTab !== "kuppis" &&
// // //           activeTab !== "withdrawals" && (
// // //             <button
// // //               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// // //               onClick={handleAdd}
// // //             >
// // //               Add New {activeTab.slice(0, -1)}
// // //             </button>
// // //           )}
// // //       </div>

// // //       {renderTable()}
// // //       {renderForm()}
// // //       {renderRejectionForm()}
// // //     </div>
// // //   );
// // // };

// // // export default MasterData;

// // // src/pages/MasterData.js
// // import React, { useState, useEffect } from "react";
// // import { adminService } from "../services/adminService";

// // const MasterData = () => {
// //   const [activeTab, setActiveTab] = useState("universities");
// //   const [data, setData] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [showForm, setShowForm] = useState(false);
// //   const [editingItem, setEditingItem] = useState(null);
// //   const [formData, setFormData] = useState({});
// //   const [rejectionReason, setRejectionReason] = useState("");
// //   const [showRejectionForm, setShowRejectionForm] = useState(false);
// //   const [rejectionItemId, setRejectionItemId] = useState(null);
// //   const [rejectionType, setRejectionType] = useState("");

// //   // State for related data
// //   const [universities, setUniversities] = useState([]);
// //   const [departments, setDepartments] = useState([]);
// //   const [degrees, setDegrees] = useState([]);
// //   const [academicYears, setAcademicYears] = useState([]);

// //   // State for image upload
// //   const [universityImage, setUniversityImage] = useState(null);
// //   const [imagePreview, setImagePreview] = useState("");

// //   // Fetch data based on active tab
// //   useEffect(() => {
// //     fetchData();
// //     // Fetch related data when needed
// //     if (
// //       activeTab === "departments" ||
// //       activeTab === "degrees" ||
// //       activeTab === "academicYears" ||
// //       activeTab === "subjects"
// //     ) {
// //       fetchUniversities();
// //     }
// //     if (
// //       activeTab === "degrees" ||
// //       activeTab === "academicYears" ||
// //       activeTab === "subjects"
// //     ) {
// //       fetchDepartments();
// //     }
// //     if (activeTab === "academicYears" || activeTab === "subjects") {
// //       fetchDegrees();
// //     }
// //     if (activeTab === "subjects") {
// //       fetchAcademicYears();
// //     }
// //   }, [activeTab]);

// //   const fetchData = async () => {
// //     setLoading(true);
// //     setError("");
// //     try {
// //       let result;
// //       switch (activeTab) {
// //         case "universities":
// //           result = await adminService.getAllUniversities();
// //           break;
// //         case "departments":
// //           result = await adminService.getAllDepartments();
// //           break;
// //         case "degrees":
// //           result = await adminService.getAllDegrees();
// //           break;
// //         case "academicYears":
// //           result = await adminService.getAllAcademicYears();
// //           break;
// //         case "subjects":
// //           result = await adminService.getAllSubjects();
// //           break;
// //         case "tutors":
// //           result = await adminService.getPendingTutors();
// //           break;
// //         case "kuppis":
// //           result = await adminService.getPendingKuppis();
// //           break;
// //         case "withdrawals":
// //           result = await adminService.getPendingWithdrawals();
// //           break;
// //         default:
// //           result = [];
// //       }
// //       // Ensure result is an array before setting state
// //       if (Array.isArray(result)) {
// //         setData(result);
// //       } else if (result && result.data && Array.isArray(result.data)) {
// //         setData(result.data);
// //       } else if (result && typeof result === "object") {
// //         // Check if it's an object with a property that contains an array
// //         const possibleArrayKeys = ["data", "content", "items", "results"];
// //         let foundArray = null;
// //         for (const key of possibleArrayKeys) {
// //           if (result[key] && Array.isArray(result[key])) {
// //             foundArray = result[key];
// //             break;
// //           }
// //         }
// //         if (foundArray) {
// //           setData(foundArray);
// //         } else {
// //           console.error("Unexpected response structure:", result);
// //           setData([]);
// //         }
// //       } else {
// //         console.error("Response is not an array:", result);
// //         setData([]);
// //       }
// //     } catch (err) {
// //       setError("Failed to fetch data. Please try again.");
// //       console.error(err);
// //       setData([]); // Set to empty array on error to prevent map errors
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Functions to fetch related data
// //   const fetchUniversities = async () => {
// //     try {
// //       const result = await adminService.getAllUniversities();
// //       setUniversities(Array.isArray(result) ? result : []);
// //     } catch (err) {
// //       console.error("Failed to fetch universities:", err);
// //       setUniversities([]);
// //     }
// //   };

// //   const fetchDepartments = async () => {
// //     try {
// //       const result = await adminService.getAllDepartments();
// //       setDepartments(Array.isArray(result) ? result : []);
// //     } catch (err) {
// //       console.error("Failed to fetch departments:", err);
// //       setDepartments([]);
// //     }
// //   };

// //   const fetchDegrees = async () => {
// //     try {
// //       const result = await adminService.getAllDegrees();
// //       setDegrees(Array.isArray(result) ? result : []);
// //     } catch (err) {
// //       console.error("Failed to fetch degrees:", err);
// //       setDegrees([]);
// //     }
// //   };

// //   const fetchAcademicYears = async () => {
// //     try {
// //       const result = await adminService.getAllAcademicYears();
// //       setAcademicYears(Array.isArray(result) ? result : []);
// //     } catch (err) {
// //       console.error("Failed to fetch academic years:", err);
// //       setAcademicYears([]);
// //     }
// //   };

// //   const handleAdd = () => {
// //     setEditingItem(null);
// //     setFormData(getEmptyFormData());
// //     setImagePreview(""); // Reset image preview
// //     setUniversityImage(null); // Reset image
// //     setShowForm(true);
// //   };

// //   const handleEdit = (item) => {
// //     setEditingItem(item);
// //     setFormData(item);
// //     setImagePreview(item.imageUrl || ""); // Set image preview if exists
// //     setShowForm(true);
// //   };

// //   const handleDelete = async (id) => {
// //     if (window.confirm("Are you sure you want to delete this item?")) {
// //       try {
// //         switch (activeTab) {
// //           case "universities":
// //             await adminService.deleteUniversity(id);
// //             break;
// //           case "departments":
// //             await adminService.deleteDepartment(id);
// //             break;
// //           case "degrees":
// //             await adminService.deleteDegree(id);
// //             break;
// //           case "academicYears":
// //             await adminService.deleteAcademicYear(id);
// //             break;
// //           case "subjects":
// //             await adminService.deleteSubject(id);
// //             break;
// //           default:
// //             break;
// //         }
// //         fetchData();
// //       } catch (err) {
// //         setError("Failed to delete item. Please try again.");
// //       }
// //     }
// //   };

// //   const handleVerifyTutor = async (id) => {
// //     try {
// //       await adminService.verifyTutor(id);
// //       fetchData();
// //     } catch (err) {
// //       setError("Failed to verify tutor. Please try again.");
// //     }
// //   };

// //   const handleRejectTutor = async (id) => {
// //     if (
// //       window.confirm("Are you sure you want to reject this tutor application?")
// //     ) {
// //       try {
// //         await adminService.rejectTutor(id);
// //         fetchData();
// //       } catch (err) {
// //         setError("Failed to reject tutor. Please try again.");
// //       }
// //     }
// //   };

// //   const handleApproveKuppi = async (id) => {
// //     try {
// //       await adminService.approveKuppi(id);
// //       fetchData();
// //     } catch (err) {
// //       setError("Failed to approve kuppi. Please try again.");
// //     }
// //   };

// //   const handleRejectKuppi = async (id) => {
// //     setRejectionItemId(id);
// //     setRejectionType("kuppi");
// //     setShowRejectionForm(true);
// //   };

// //   const handleApproveWithdrawal = async (id) => {
// //     try {
// //       await adminService.approveWithdrawal(id);
// //       fetchData();
// //     } catch (err) {
// //       setError("Failed to approve withdrawal. Please try again.");
// //     }
// //   };

// //   const handleRejectWithdrawal = async (id) => {
// //     setRejectionItemId(id);
// //     setRejectionType("withdrawal");
// //     setShowRejectionForm(true);
// //   };

// //   const handleRejectionSubmit = async () => {
// //     try {
// //       if (rejectionType === "kuppi") {
// //         await adminService.rejectKuppi(rejectionItemId, rejectionReason);
// //       } else if (rejectionType === "withdrawal") {
// //         await adminService.rejectWithdrawal(rejectionItemId, rejectionReason);
// //       }
// //       setShowRejectionForm(false);
// //       setRejectionReason("");
// //       setRejectionItemId(null);
// //       setRejectionType("");
// //       fetchData();
// //     } catch (err) {
// //       setError("Failed to process rejection. Please try again.");
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       if (editingItem) {
// //         // Update existing item
// //         switch (activeTab) {
// //           case "universities":
// //             await adminService.updateUniversity(
// //               editingItem.id,
// //               formData,
// //               universityImage,
// //             );
// //             break;
// //           case "departments":
// //             await adminService.updateDepartment(editingItem.id, formData);
// //             break;
// //           case "degrees":
// //             await adminService.updateDegree(editingItem.id, formData);
// //             break;
// //           case "academicYears":
// //             await adminService.updateAcademicYear(editingItem.id, formData);
// //             break;
// //           case "subjects":
// //             await adminService.updateSubject(editingItem.id, formData);
// //             break;
// //           default:
// //             break;
// //         }
// //       } else {
// //         // Create new item
// //         switch (activeTab) {
// //           case "universities":
// //             await adminService.createUniversity(formData, universityImage);
// //             break;
// //           case "departments":
// //             await adminService.createDepartment(formData);
// //             break;
// //           case "degrees":
// //             await adminService.createDegree(formData);
// //             break;
// //           case "academicYears":
// //             await adminService.createAcademicYear(formData);
// //             break;
// //           case "subjects":
// //             await adminService.createSubject(formData);
// //             break;
// //           default:
// //             break;
// //         }
// //       }
// //       setShowForm(false);
// //       setImagePreview(""); // Reset image preview
// //       setUniversityImage(null); // Reset image
// //       fetchData();
// //     } catch (err) {
// //       setError("Failed to save item. Please try again.");
// //     }
// //   };

// //   const getEmptyFormData = () => {
// //     switch (activeTab) {
// //       case "universities":
// //         return {
// //           name: "",
// //           description: "",
// //           location: "",
// //           imageUrl: "", // Add imageUrl field
// //         };
// //       case "departments":
// //         return { name: "", description: "", universityId: "" };
// //       case "degrees":
// //         return { name: "", description: "", departmentId: "", duration: "" };
// //       case "academicYears":
// //         return { year: "", degreeId: "" };
// //       case "subjects":
// //         return {
// //           name: "",
// //           subjectCode: "",
// //           description: "",
// //           degreeId: "",
// //           departmentId: "",
// //           academicYear: "",
// //         };
// //       default:
// //         return {};
// //     }
// //   };

// //   // Add image handling functions
// //   const handleImageChange = (e) => {
// //     const file = e.target.files[0];
// //     if (file) {
// //       setUniversityImage(file);
// //       const reader = new FileReader();
// //       reader.onloadend = () => {
// //         setImagePreview(reader.result);
// //       };
// //       reader.readAsDataURL(file);
// //     }
// //   };

// //   const renderForm = () => {
// //     if (!showForm) return null;

// //     return (
// //       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// //         <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// //           <h3 className="text-lg font-bold text-gray-900 mb-4">
// //             {editingItem
// //               ? `Edit ${activeTab.slice(0, -1)}`
// //               : `Add New ${activeTab.slice(0, -1)}`}
// //           </h3>
// //           <form onSubmit={handleSubmit}>
// //             {/* Form fields for each entity type */}
// //             {activeTab === "universities" && (
// //               <>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="name"
// //                   >
// //                     Name
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="name"
// //                     type="text"
// //                     placeholder="University Name"
// //                     value={formData.name || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, name: e.target.value })
// //                     }
// //                     required
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="description"
// //                   >
// //                     Description
// //                   </label>
// //                   <textarea
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="description"
// //                     placeholder="Description"
// //                     value={formData.description || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, description: e.target.value })
// //                     }
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="location"
// //                   >
// //                     Location
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="location"
// //                     type="text"
// //                     placeholder="Location"
// //                     value={formData.location || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, location: e.target.value })
// //                     }
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="image"
// //                   >
// //                     University Image
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="image"
// //                     type="file"
// //                     accept="image/*"
// //                     onChange={handleImageChange}
// //                   />
// //                   {imagePreview && (
// //                     <div className="mt-2">
// //                       <img
// //                         src={imagePreview}
// //                         alt="University preview"
// //                         className="h-32 w-32 object-cover rounded"
// //                       />
// //                     </div>
// //                   )}
// //                 </div>
// //               </>
// //             )}
// //             {activeTab === "departments" && (
// //               <>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="name"
// //                   >
// //                     Name
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="name"
// //                     type="text"
// //                     placeholder="Department Name"
// //                     value={formData.name || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, name: e.target.value })
// //                     }
// //                     required
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="description"
// //                   >
// //                     Description
// //                   </label>
// //                   <textarea
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="description"
// //                     placeholder="Description"
// //                     value={formData.description || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, description: e.target.value })
// //                     }
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="universityId"
// //                   >
// //                     University
// //                   </label>
// //                   <select
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="universityId"
// //                     value={formData.universityId || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, universityId: e.target.value })
// //                     }
// //                     required
// //                   >
// //                     <option value="">Select University</option>
// //                     {universities.map((university) => (
// //                       <option key={university.id} value={university.id}>
// //                         {university.name}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>
// //               </>
// //             )}
// //             {activeTab === "degrees" && (
// //               <>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="name"
// //                   >
// //                     Name
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="name"
// //                     type="text"
// //                     placeholder="Degree Name"
// //                     value={formData.name || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, name: e.target.value })
// //                     }
// //                     required
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="description"
// //                   >
// //                     Description
// //                   </label>
// //                   <textarea
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="description"
// //                     placeholder="Description"
// //                     value={formData.description || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, description: e.target.value })
// //                     }
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="departmentId"
// //                   >
// //                     Department
// //                   </label>
// //                   <select
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="departmentId"
// //                     value={formData.departmentId || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, departmentId: e.target.value })
// //                     }
// //                     required
// //                   >
// //                     <option value="">Select Department</option>
// //                     {departments.map((department) => (
// //                       <option key={department.id} value={department.id}>
// //                         {department.name}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="duration"
// //                   >
// //                     Duration (years)
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="duration"
// //                     type="number"
// //                     placeholder="Duration in years"
// //                     value={formData.duration || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, duration: e.target.value })
// //                     }
// //                   />
// //                 </div>
// //               </>
// //             )}
// //             {activeTab === "academicYears" && (
// //               <>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="year"
// //                   >
// //                     Year
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="year"
// //                     type="number"
// //                     placeholder="Academic Year"
// //                     value={formData.year || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, year: e.target.value })
// //                     }
// //                     required
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="degreeId"
// //                   >
// //                     Degree
// //                   </label>
// //                   <select
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="degreeId"
// //                     value={formData.degreeId || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, degreeId: e.target.value })
// //                     }
// //                     required
// //                   >
// //                     <option value="">Select Degree</option>
// //                     {degrees.map((degree) => (
// //                       <option key={degree.id} value={degree.id}>
// //                         {degree.name}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>
// //               </>
// //             )}
// //             {activeTab === "subjects" && (
// //               <>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="name"
// //                   >
// //                     Name
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="name"
// //                     type="text"
// //                     placeholder="Subject Name"
// //                     value={formData.name || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, name: e.target.value })
// //                     }
// //                     required
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="subjectCode"
// //                   >
// //                     Subject Code
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="subjectCode"
// //                     type="text"
// //                     placeholder="Subject Code"
// //                     value={formData.subjectCode || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, subjectCode: e.target.value })
// //                     }
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="description"
// //                   >
// //                     Description
// //                   </label>
// //                   <textarea
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="description"
// //                     placeholder="Description"
// //                     value={formData.description || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, description: e.target.value })
// //                     }
// //                   />
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="degreeId"
// //                   >
// //                     Degree
// //                   </label>
// //                   <select
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="degreeId"
// //                     value={formData.degreeId || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, degreeId: e.target.value })
// //                     }
// //                     required
// //                   >
// //                     <option value="">Select Degree</option>
// //                     {degrees.map((degree) => (
// //                       <option key={degree.id} value={degree.id}>
// //                         {degree.name}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="departmentId"
// //                   >
// //                     Department
// //                   </label>
// //                   <select
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="departmentId"
// //                     value={formData.departmentId || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, departmentId: e.target.value })
// //                     }
// //                   >
// //                     <option value="">Select Department</option>
// //                     {departments.map((department) => (
// //                       <option key={department.id} value={department.id}>
// //                         {department.name}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>
// //                 <div className="mb-4">
// //                   <label
// //                     className="block text-gray-700 text-sm font-bold mb-2"
// //                     htmlFor="academicYear"
// //                   >
// //                     Academic Year
// //                   </label>
// //                   <input
// //                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                     id="academicYear"
// //                     type="number"
// //                     placeholder="Academic Year"
// //                     value={formData.academicYear || ""}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, academicYear: e.target.value })
// //                     }
// //                     required
// //                   />
// //                 </div>
// //               </>
// //             )}
// //             <div className="flex justify-end">
// //               <button
// //                 type="button"
// //                 className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// //                 onClick={() => {
// //                   setShowForm(false);
// //                   setImagePreview(""); // Reset image preview
// //                   setUniversityImage(null); // Reset image
// //                 }}
// //               >
// //                 Cancel
// //               </button>
// //               <button
// //                 type="submit"
// //                 className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// //               >
// //                 {editingItem ? "Update" : "Create"}
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       </div>
// //     );
// //   };

// //   const renderTable = () => {
// //     if (loading) {
// //       return (
// //         <div className="flex justify-center items-center h-64">
// //           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
// //         </div>
// //       );
// //     }
// //     if (error) {
// //       return <div className="text-red-500">{error}</div>;
// //     }
// //     if (!data || data.length === 0) {
// //       return <div className="text-gray-500">No data found</div>;
// //     }

// //     return (
// //       <div className="overflow-x-auto">
// //         <table className="min-w-full bg-white">
// //           <thead className="bg-gray-800 text-white">
// //             <tr>
// //               {activeTab === "universities" && (
// //                 <>
// //                   <th className="w-1/4 px-4 py-2">Image</th>
// //                   <th className="w-1/4 px-4 py-2">Name</th>
// //                   <th className="w-1/4 px-4 py-2">Location</th>
// //                   <th className="w-1/4 px-4 py-2">Actions</th>
// //                 </>
// //               )}
// //               {activeTab === "departments" && (
// //                 <>
// //                   <th className="w-1/3 px-4 py-2">Name</th>
// //                   <th className="w-1/3 px-4 py-2">University</th>
// //                   <th className="w-1/3 px-4 py-2">Actions</th>
// //                 </>
// //               )}
// //               {activeTab === "degrees" && (
// //                 <>
// //                   <th className="w-1/4 px-4 py-2">Name</th>
// //                   <th className="w-1/4 px-4 py-2">Department</th>
// //                   <th className="w-1/4 px-4 py-2">Duration</th>
// //                   <th className="w-1/4 px-4 py-2">Actions</th>
// //                 </>
// //               )}
// //               {activeTab === "academicYears" && (
// //                 <>
// //                   <th className="w-1/3 px-4 py-2">Year</th>
// //                   <th className="w-1/3 px-4 py-2">Degree</th>
// //                   <th className="w-1/3 px-4 py-2">Actions</th>
// //                 </>
// //               )}
// //               {activeTab === "subjects" && (
// //                 <>
// //                   <th className="w-1/5 px-4 py-2">Name</th>
// //                   <th className="w-1/5 px-4 py-2">Code</th>
// //                   <th className="w-1/5 px-4 py-2">Degree</th>
// //                   <th className="w-1/5 px-4 py-2">Year</th>
// //                   <th className="w-1/5 px-4 py-2">Actions</th>
// //                 </>
// //               )}
// //               {activeTab === "tutors" && (
// //                 <>
// //                   <th className="w-1/4 px-4 py-2">Name</th>
// //                   <th className="w-1/4 px-4 py-2">Email</th>
// //                   <th className="w-1/4 px-4 py-2">Qualifications</th>
// //                   <th className="w-1/4 px-4 py-2">Actions</th>
// //                 </>
// //               )}
// //               {activeTab === "kuppis" && (
// //                 <>
// //                   <th className="w-1/4 px-4 py-2">Title</th>
// //                   <th className="w-1/4 px-4 py-2">Tutor</th>
// //                   <th className="w-1/4 px-4 py-2">Price</th>
// //                   <th className="w-1/4 px-4 py-2">Actions</th>
// //                 </>
// //               )}
// //               {activeTab === "withdrawals" && (
// //                 <>
// //                   <th className="w-1/4 px-4 py-2">Tutor</th>
// //                   <th className="w-1/4 px-4 py-2">Amount</th>
// //                   <th className="w-1/4 px-4 py-2">Date</th>
// //                   <th className="w-1/4 px-4 py-2">Actions</th>
// //                 </>
// //               )}
// //             </tr>
// //           </thead>
// //           <tbody className="text-gray-700">
// //             {data.map((item) => (
// //               <tr key={item.id} className="bg-gray-100">
// //                 {activeTab === "universities" && (
// //                   <>
// //                     <td className="border px-4 py-2">
// //                       {item.imageUrl ? (
// //                         <img
// //                           src={item.imageUrl}
// //                           alt={item.name}
// //                           className="h-16 w-16 object-cover rounded"
// //                         />
// //                       ) : (
// //                         <div className="h-16 w-16 bg-gray-200 rounded flex items-center justify-center text-gray-500 text-xs">
// //                           No Image
// //                         </div>
// //                       )}
// //                     </td>
// //                     <td className="border px-4 py-2">{item.name}</td>
// //                     <td className="border px-4 py-2">{item.location}</td>
// //                     <td className="border px-4 py-2">
// //                       <button
// //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// //                         onClick={() => handleEdit(item)}
// //                       >
// //                         Edit
// //                       </button>
// //                       <button
// //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// //                         onClick={() => handleDelete(item.id)}
// //                       >
// //                         Delete
// //                       </button>
// //                     </td>
// //                   </>
// //                 )}
// //                 {activeTab === "departments" && (
// //                   <>
// //                     <td className="border px-4 py-2">{item.name}</td>
// //                     <td className="border px-4 py-2">
// //                       {item.university?.name}
// //                     </td>
// //                     <td className="border px-4 py-2">
// //                       <button
// //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// //                         onClick={() => handleEdit(item)}
// //                       >
// //                         Edit
// //                       </button>
// //                       <button
// //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// //                         onClick={() => handleDelete(item.id)}
// //                       >
// //                         Delete
// //                       </button>
// //                     </td>
// //                   </>
// //                 )}
// //                 {activeTab === "degrees" && (
// //                   <>
// //                     <td className="border px-4 py-2">{item.name}</td>
// //                     <td className="border px-4 py-2">
// //                       {item.department?.name}
// //                     </td>
// //                     <td className="border px-4 py-2">{item.duration} years</td>
// //                     <td className="border px-4 py-2">
// //                       <button
// //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// //                         onClick={() => handleEdit(item)}
// //                       >
// //                         Edit
// //                       </button>
// //                       <button
// //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// //                         onClick={() => handleDelete(item.id)}
// //                       >
// //                         Delete
// //                       </button>
// //                     </td>
// //                   </>
// //                 )}
// //                 {activeTab === "academicYears" && (
// //                   <>
// //                     <td className="border px-4 py-2">{item.year}</td>
// //                     <td className="border px-4 py-2">{item.degree?.name}</td>
// //                     <td className="border px-4 py-2">
// //                       <button
// //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// //                         onClick={() => handleEdit(item)}
// //                       >
// //                         Edit
// //                       </button>
// //                       <button
// //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// //                         onClick={() => handleDelete(item.id)}
// //                       >
// //                         Delete
// //                       </button>
// //                     </td>
// //                   </>
// //                 )}
// //                 {activeTab === "subjects" && (
// //                   <>
// //                     <td className="border px-4 py-2">{item.name}</td>
// //                     <td className="border px-4 py-2">{item.subjectCode}</td>
// //                     <td className="border px-4 py-2">{item.degree?.name}</td>
// //                     <td className="border px-4 py-2">{item.academicYear}</td>
// //                     <td className="border px-4 py-2">
// //                       <button
// //                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
// //                         onClick={() => handleEdit(item)}
// //                       >
// //                         Edit
// //                       </button>
// //                       <button
// //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// //                         onClick={() => handleDelete(item.id)}
// //                       >
// //                         Delete
// //                       </button>
// //                     </td>
// //                   </>
// //                 )}
// //                 {activeTab === "tutors" && (
// //                   <>
// //                     <td className="border px-4 py-2">{item.fullName}</td>
// //                     <td className="border px-4 py-2">{item.email}</td>
// //                     <td className="border px-4 py-2">{item.qualifications}</td>
// //                     <td className="border px-4 py-2">
// //                       <button
// //                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
// //                         onClick={() => handleVerifyTutor(item.id)}
// //                       >
// //                         Verify
// //                       </button>
// //                       <button
// //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// //                         onClick={() => handleRejectTutor(item.id)}
// //                       >
// //                         Reject
// //                       </button>
// //                     </td>
// //                   </>
// //                 )}
// //                 {activeTab === "kuppis" && (
// //                   <>
// //                     <td className="border px-4 py-2">{item.title}</td>
// //                     <td className="border px-4 py-2">
// //                       {item.tutorFullName || "N/A"}
// //                     </td>
// //                     <td className="border px-4 py-2">{item.price} LKR</td>
// //                     <td className="border px-4 py-2">
// //                       <button
// //                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
// //                         onClick={() => handleApproveKuppi(item.id)}
// //                       >
// //                         Approve
// //                       </button>
// //                       <button
// //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// //                         onClick={() => handleRejectKuppi(item.id)}
// //                       >
// //                         Reject
// //                       </button>
// //                     </td>
// //                   </>
// //                 )}
// //                 {activeTab === "withdrawals" && (
// //                   <>
// //                     <td className="border px-4 py-2">{item.tutor?.fullName}</td>
// //                     <td className="border px-4 py-2">${item.amount}</td>
// //                     <td className="border px-4 py-2">
// //                       {new Date(item.createdAt).toLocaleDateString()}
// //                     </td>
// //                     <td className="border px-4 py-2">
// //                       <button
// //                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
// //                         onClick={() => handleApproveWithdrawal(item.id)}
// //                       >
// //                         Approve
// //                       </button>
// //                       <button
// //                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
// //                         onClick={() => handleRejectWithdrawal(item.id)}
// //                       >
// //                         Reject
// //                       </button>
// //                     </td>
// //                   </>
// //                 )}
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     );
// //   };

// //   const renderRejectionForm = () => {
// //     if (!showRejectionForm) return null;

// //     return (
// //       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
// //         <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
// //           <h3 className="text-lg font-bold text-gray-900 mb-4">
// //             Rejection Reason
// //           </h3>
// //           <form onSubmit={handleRejectionSubmit}>
// //             <div className="mb-4">
// //               <label
// //                 className="block text-gray-700 text-sm font-bold mb-2"
// //                 htmlFor="rejectionReason"
// //               >
// //                 Please provide a reason for rejection
// //               </label>
// //               <textarea
// //                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
// //                 id="rejectionReason"
// //                 rows="4"
// //                 placeholder="Reason for rejection"
// //                 value={rejectionReason}
// //                 onChange={(e) => setRejectionReason(e.target.value)}
// //                 required
// //               />
// //             </div>
// //             <div className="flex justify-end">
// //               <button
// //                 type="button"
// //                 className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// //                 onClick={() => {
// //                   setShowRejectionForm(false);
// //                   setRejectionReason("");
// //                   setRejectionItemId(null);
// //                   setRejectionType("");
// //                 }}
// //               >
// //                 Cancel
// //               </button>
// //               <button
// //                 type="submit"
// //                 className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
// //               >
// //                 Submit Rejection
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       </div>
// //     );
// //   };

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Panel</h1>
// //       <div className="flex border-b border-gray-200 mb-6">
// //         <button
// //           className={`py-2 px-4 font-medium text-sm ${
// //             activeTab === "universities"
// //               ? "border-b-2 border-blue-500 text-blue-600"
// //               : "text-gray-500 hover:text-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("universities")}
// //         >
// //           Universities
// //         </button>
// //         <button
// //           className={`py-2 px-4 font-medium text-sm ${
// //             activeTab === "departments"
// //               ? "border-b-2 border-blue-500 text-blue-600"
// //               : "text-gray-500 hover:text-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("departments")}
// //         >
// //           Departments
// //         </button>
// //         <button
// //           className={`py-2 px-4 font-medium text-sm ${
// //             activeTab === "degrees"
// //               ? "border-b-2 border-blue-500 text-blue-600"
// //               : "text-gray-500 hover:text-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("degrees")}
// //         >
// //           Degrees
// //         </button>
// //         <button
// //           className={`py-2 px-4 font-medium text-sm ${
// //             activeTab === "academicYears"
// //               ? "border-b-2 border-blue-500 text-blue-600"
// //               : "text-gray-500 hover:text-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("academicYears")}
// //         >
// //           Academic Years
// //         </button>
// //         <button
// //           className={`py-2 px-4 font-medium text-sm ${
// //             activeTab === "subjects"
// //               ? "border-b-2 border-blue-500 text-blue-600"
// //               : "text-gray-500 hover:text-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("subjects")}
// //         >
// //           Subjects
// //         </button>
// //         <button
// //           className={`py-2 px-4 font-medium text-sm ${
// //             activeTab === "tutors"
// //               ? "border-b-2 border-blue-500 text-blue-600"
// //               : "text-gray-500 hover:text-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("tutors")}
// //         >
// //           Tutor Applications
// //         </button>
// //         <button
// //           className={`py-2 px-4 font-medium text-sm ${
// //             activeTab === "kuppis"
// //               ? "border-b-2 border-blue-500 text-blue-600"
// //               : "text-gray-500 hover:text-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("kuppis")}
// //         >
// //           Pending Kuppis
// //         </button>
// //         <button
// //           className={`py-2 px-4 font-medium text-sm ${
// //             activeTab === "withdrawals"
// //               ? "border-b-2 border-blue-500 text-blue-600"
// //               : "text-gray-500 hover:text-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("withdrawals")}
// //         >
// //           Pending Withdrawals
// //         </button>
// //       </div>
// //       <div className="mb-4 flex justify-end">
// //         {activeTab !== "tutors" &&
// //           activeTab !== "kuppis" &&
// //           activeTab !== "withdrawals" && (
// //             <button
// //               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// //               onClick={handleAdd}
// //             >
// //               Add New {activeTab.slice(0, -1)}
// //             </button>
// //           )}
// //       </div>
// //       {renderTable()}
// //       {renderForm()}
// //       {renderRejectionForm()}
// //     </div>
// //   );
// // };

// // export default MasterData;

// import React, { useState, useEffect } from "react";
// import { adminService } from "../services/adminService";

// const MasterData = () => {
//   const [activeTab, setActiveTab] = useState("universities");
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [editingItem, setEditingItem] = useState(null);
//   const [formData, setFormData] = useState({});
//   const [rejectionReason, setRejectionReason] = useState("");
//   const [showRejectionForm, setShowRejectionForm] = useState(false);
//   const [rejectionItemId, setRejectionItemId] = useState(null);
//   const [rejectionType, setRejectionType] = useState("");

//   // State for related data
//   const [universities, setUniversities] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [degrees, setDegrees] = useState([]);
//   const [academicYears, setAcademicYears] = useState([]);

//   // State for image upload
//   const [universityImage, setUniversityImage] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");

//   // Fetch data based on active tab
//   useEffect(() => {
//     fetchData();
//     // Fetch related data when needed
//     if (
//       activeTab === "departments" ||
//       activeTab === "degrees" ||
//       activeTab === "academicYears" ||
//       activeTab === "subjects"
//     ) {
//       fetchUniversities();
//     }
//     if (
//       activeTab === "degrees" ||
//       activeTab === "academicYears" ||
//       activeTab === "subjects"
//     ) {
//       fetchDepartments();
//     }
//     if (activeTab === "academicYears" || activeTab === "subjects") {
//       fetchDegrees();
//     }
//     if (activeTab === "subjects") {
//       fetchAcademicYears();
//     }
//   }, [activeTab]);

//   const fetchData = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       let result;
//       switch (activeTab) {
//         case "universities":
//           result = await adminService.getAllUniversities();
//           break;
//         case "departments":
//           result = await adminService.getAllDepartments();
//           break;
//         case "degrees":
//           result = await adminService.getAllDegrees();
//           break;
//         case "academicYears":
//           result = await adminService.getAllAcademicYears();
//           break;
//         case "subjects":
//           result = await adminService.getAllSubjects();
//           break;
//         case "tutors":
//           result = await adminService.getPendingTutors();
//           break;
//         case "kuppis":
//           result = await adminService.getPendingKuppis();
//           break;
//         case "withdrawals":
//           result = await adminService.getPendingWithdrawals();
//           break;
//         default:
//           result = [];
//       }
//       // Ensure result is an array before setting state
//       if (Array.isArray(result)) {
//         setData(result);
//       } else if (result && result.data && Array.isArray(result.data)) {
//         setData(result.data);
//       } else if (result && typeof result === "object") {
//         // Check if it's an object with a property that contains an array
//         const possibleArrayKeys = ["data", "content", "items", "results"];
//         let foundArray = null;
//         for (const key of possibleArrayKeys) {
//           if (result[key] && Array.isArray(result[key])) {
//             foundArray = result[key];
//             break;
//           }
//         }
//         if (foundArray) {
//           setData(foundArray);
//         } else {
//           console.error("Unexpected response structure:", result);
//           setData([]);
//         }
//       } else {
//         console.error("Response is not an array:", result);
//         setData([]);
//       }
//     } catch (err) {
//       setError("Failed to fetch data. Please try again.");
//       console.error(err);
//       setData([]); // Set to empty array on error to prevent map errors
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Functions to fetch related data
//   const fetchUniversities = async () => {
//     try {
//       const result = await adminService.getAllUniversities();
//       setUniversities(Array.isArray(result) ? result : []);
//     } catch (err) {
//       console.error("Failed to fetch universities:", err);
//       setUniversities([]);
//     }
//   };

//   const fetchDepartments = async () => {
//     try {
//       const result = await adminService.getAllDepartments();
//       setDepartments(Array.isArray(result) ? result : []);
//     } catch (err) {
//       console.error("Failed to fetch departments:", err);
//       setDepartments([]);
//     }
//   };

//   const fetchDegrees = async () => {
//     try {
//       const result = await adminService.getAllDegrees();
//       setDegrees(Array.isArray(result) ? result : []);
//     } catch (err) {
//       console.error("Failed to fetch degrees:", err);
//       setDegrees([]);
//     }
//   };

//   const fetchAcademicYears = async () => {
//     try {
//       const result = await adminService.getAllAcademicYears();
//       setAcademicYears(Array.isArray(result) ? result : []);
//     } catch (err) {
//       console.error("Failed to fetch academic years:", err);
//       setAcademicYears([]);
//     }
//   };

//   const handleAdd = () => {
//     setEditingItem(null);
//     setFormData(getEmptyFormData());
//     setImagePreview(""); // Reset image preview
//     setUniversityImage(null); // Reset image
//     setShowForm(true);
//   };

//   const handleEdit = (item) => {
//     setEditingItem(item);
//     setFormData(item);
//     setImagePreview(item.imageUrl || ""); // Set image preview if exists
//     setShowForm(true);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this item?")) {
//       try {
//         switch (activeTab) {
//           case "universities":
//             await adminService.deleteUniversity(id);
//             break;
//           case "departments":
//             await adminService.deleteDepartment(id);
//             break;
//           case "degrees":
//             await adminService.deleteDegree(id);
//             break;
//           case "academicYears":
//             await adminService.deleteAcademicYear(id);
//             break;
//           case "subjects":
//             await adminService.deleteSubject(id);
//             break;
//           default:
//             break;
//         }
//         fetchData();
//       } catch (err) {
//         setError("Failed to delete item. Please try again.");
//       }
//     }
//   };

//   const handleVerifyTutor = async (id) => {
//     try {
//       await adminService.verifyTutor(id);
//       fetchData();
//     } catch (err) {
//       setError("Failed to verify tutor. Please try again.");
//     }
//   };

//   const handleRejectTutor = async (id) => {
//     if (
//       window.confirm("Are you sure you want to reject this tutor application?")
//     ) {
//       try {
//         await adminService.rejectTutor(id);
//         fetchData();
//       } catch (err) {
//         setError("Failed to reject tutor. Please try again.");
//       }
//     }
//   };

//   const handleApproveKuppi = async (id) => {
//     try {
//       await adminService.approveKuppi(id);
//       fetchData();
//     } catch (err) {
//       setError("Failed to approve kuppi. Please try again.");
//     }
//   };

//   const handleRejectKuppi = async (id) => {
//     setRejectionItemId(id);
//     setRejectionType("kuppi");
//     setShowRejectionForm(true);
//   };

//   const handleApproveWithdrawal = async (id) => {
//     try {
//       await adminService.approveWithdrawal(id);
//       fetchData();
//     } catch (err) {
//       setError("Failed to approve withdrawal. Please try again.");
//     }
//   };

//   const handleRejectWithdrawal = async (id) => {
//     setRejectionItemId(id);
//     setRejectionType("withdrawal");
//     setShowRejectionForm(true);
//   };

//   const handleRejectionSubmit = async () => {
//     try {
//       if (rejectionType === "kuppi") {
//         await adminService.rejectKuppi(rejectionItemId, rejectionReason);
//       } else if (rejectionType === "withdrawal") {
//         await adminService.rejectWithdrawal(rejectionItemId, rejectionReason);
//       }
//       setShowRejectionForm(false);
//       setRejectionReason("");
//       setRejectionItemId(null);
//       setRejectionType("");
//       fetchData();
//     } catch (err) {
//       setError("Failed to process rejection. Please try again.");
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingItem) {
//         // Update existing item
//         switch (activeTab) {
//           case "universities":
//             await adminService.updateUniversity(
//               editingItem.id,
//               formData,
//               universityImage,
//             );
//             break;
//           case "departments":
//             await adminService.updateDepartment(editingItem.id, formData);
//             break;
//           case "degrees":
//             await adminService.updateDegree(editingItem.id, formData);
//             break;
//           case "academicYears":
//             await adminService.updateAcademicYear(editingItem.id, formData);
//             break;
//           case "subjects":
//             await adminService.updateSubject(editingItem.id, formData);
//             break;
//           default:
//             break;
//         }
//       } else {
//         // Create new item
//         switch (activeTab) {
//           case "universities":
//             await adminService.createUniversity(formData, universityImage);
//             break;
//           case "departments":
//             await adminService.createDepartment(formData);
//             break;
//           case "degrees":
//             await adminService.createDegree(formData);
//             break;
//           case "academicYears":
//             await adminService.createAcademicYear(formData);
//             break;
//           case "subjects":
//             await adminService.createSubject(formData);
//             break;
//           default:
//             break;
//         }
//       }
//       setShowForm(false);
//       setImagePreview(""); // Reset image preview
//       setUniversityImage(null); // Reset image
//       fetchData();
//     } catch (err) {
//       setError("Failed to save item. Please try again.");
//     }
//   };

//   const getEmptyFormData = () => {
//     switch (activeTab) {
//       case "universities":
//         return {
//           name: "",
//           description: "",
//           location: "",
//           imageUrl: "", // Add imageUrl field
//         };
//       case "departments":
//         return { name: "", description: "", universityId: "" };
//       case "degrees":
//         return { name: "", description: "", departmentId: "", duration: "" };
//       case "academicYears":
//         return { year: "", degreeId: "" };
//       case "subjects":
//         return {
//           name: "",
//           subjectCode: "",
//           description: "",
//           degreeId: "",
//           departmentId: "",
//           academicYear: "",
//         };
//       default:
//         return {};
//     }
//   };

//   // Add image handling functions
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setUniversityImage(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImagePreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const renderForm = () => {
//     if (!showForm) return null;

//     return (
//       <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//         <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
//           <button
//             onClick={() => {
//               setShowForm(false);
//               setImagePreview(""); // Reset image preview
//               setUniversityImage(null); // Reset image
//             }}
//             className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
//           >
//             ✕
//           </button>

//           <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
//             {editingItem
//               ? `Edit ${activeTab.slice(0, -1)}`
//               : `Add New ${activeTab.slice(0, -1)}`}
//           </h3>

//           <form onSubmit={handleSubmit}>
//             {/* Form fields for each entity type */}
//             {activeTab === "universities" && (
//               <>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="name"
//                   >
//                     Name
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="name"
//                     type="text"
//                     placeholder="University Name"
//                     value={formData.name || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, name: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="description"
//                   >
//                     Description
//                   </label>
//                   <textarea
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="description"
//                     placeholder="Description"
//                     value={formData.description || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="location"
//                   >
//                     Location
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="location"
//                     type="text"
//                     placeholder="Location"
//                     value={formData.location || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, location: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="image"
//                   >
//                     University Image
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="image"
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageChange}
//                   />
//                   {imagePreview && (
//                     <div className="mt-4">
//                       <img
//                         src={imagePreview}
//                         alt="University preview"
//                         className="h-32 w-32 object-cover rounded-2xl"
//                       />
//                     </div>
//                   )}
//                 </div>
//               </>
//             )}
//             {activeTab === "departments" && (
//               <>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="name"
//                   >
//                     Name
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="name"
//                     type="text"
//                     placeholder="Department Name"
//                     value={formData.name || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, name: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="description"
//                   >
//                     Description
//                   </label>
//                   <textarea
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="description"
//                     placeholder="Description"
//                     value={formData.description || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="universityId"
//                   >
//                     University
//                   </label>
//                   <select
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="universityId"
//                     value={formData.universityId || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, universityId: e.target.value })
//                     }
//                     required
//                   >
//                     <option value="">Select University</option>
//                     {universities.map((university) => (
//                       <option key={university.id} value={university.id}>
//                         {university.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </>
//             )}
//             {activeTab === "degrees" && (
//               <>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="name"
//                   >
//                     Name
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="name"
//                     type="text"
//                     placeholder="Degree Name"
//                     value={formData.name || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, name: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="description"
//                   >
//                     Description
//                   </label>
//                   <textarea
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="description"
//                     placeholder="Description"
//                     value={formData.description || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="departmentId"
//                   >
//                     Department
//                   </label>
//                   <select
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="departmentId"
//                     value={formData.departmentId || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, departmentId: e.target.value })
//                     }
//                     required
//                   >
//                     <option value="">Select Department</option>
//                     {departments.map((department) => (
//                       <option key={department.id} value={department.id}>
//                         {department.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="duration"
//                   >
//                     Duration (years)
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="duration"
//                     type="number"
//                     placeholder="Duration in years"
//                     value={formData.duration || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, duration: e.target.value })
//                     }
//                   />
//                 </div>
//               </>
//             )}
//             {activeTab === "academicYears" && (
//               <>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="year"
//                   >
//                     Year
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="year"
//                     type="number"
//                     placeholder="Academic Year"
//                     value={formData.year || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, year: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="degreeId"
//                   >
//                     Degree
//                   </label>
//                   <select
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="degreeId"
//                     value={formData.degreeId || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, degreeId: e.target.value })
//                     }
//                     required
//                   >
//                     <option value="">Select Degree</option>
//                     {degrees.map((degree) => (
//                       <option key={degree.id} value={degree.id}>
//                         {degree.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </>
//             )}
//             {activeTab === "subjects" && (
//               <>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="name"
//                   >
//                     Name
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="name"
//                     type="text"
//                     placeholder="Subject Name"
//                     value={formData.name || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, name: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="subjectCode"
//                   >
//                     Subject Code
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="subjectCode"
//                     type="text"
//                     placeholder="Subject Code"
//                     value={formData.subjectCode || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, subjectCode: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="description"
//                   >
//                     Description
//                   </label>
//                   <textarea
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="description"
//                     placeholder="Description"
//                     value={formData.description || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="degreeId"
//                   >
//                     Degree
//                   </label>
//                   <select
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="degreeId"
//                     value={formData.degreeId || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, degreeId: e.target.value })
//                     }
//                     required
//                   >
//                     <option value="">Select Degree</option>
//                     {degrees.map((degree) => (
//                       <option key={degree.id} value={degree.id}>
//                         {degree.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="departmentId"
//                   >
//                     Department
//                   </label>
//                   <select
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="departmentId"
//                     value={formData.departmentId || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, departmentId: e.target.value })
//                     }
//                   >
//                     <option value="">Select Department</option>
//                     {departments.map((department) => (
//                       <option key={department.id} value={department.id}>
//                         {department.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="mb-6">
//                   <label
//                     className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                     htmlFor="academicYear"
//                   >
//                     Academic Year
//                   </label>
//                   <input
//                     className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                     id="academicYear"
//                     type="number"
//                     placeholder="Academic Year"
//                     value={formData.academicYear || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, academicYear: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//               </>
//             )}
//             <div className="flex justify-end gap-5">
//               <button
//                 type="button"
//                 className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600
//                          text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
//                 onClick={() => {
//                   setShowForm(false);
//                   setImagePreview(""); // Reset image preview
//                   setUniversityImage(null); // Reset image
//                 }}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                          text-white rounded-2xl font-bold shadow-lg transition-all text-lg"
//               >
//                 {editingItem ? "Update" : "Create"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     );
//   };

//   const renderTable = () => {
//     if (loading) {
//       return (
//         <div className="flex justify-center items-center h-64">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
//         </div>
//       );
//     }
//     if (error) {
//       return (
//         <div className="text-red-500 text-center py-10 font-medium">
//           {error}
//         </div>
//       );
//     }
//     if (!data || data.length === 0) {
//       return (
//         <div className="text-gray-500 text-center py-10 text-lg">
//           No data found
//         </div>
//       );
//     }

//     return (
//       <div className="overflow-x-auto">
//         <table className="min-w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden">
//           <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
//             <tr>
//               {activeTab === "universities" && (
//                 <>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Image
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Name
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Location
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Actions
//                   </th>
//                 </>
//               )}
//               {activeTab === "departments" && (
//                 <>
//                   <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
//                     Name
//                   </th>
//                   <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
//                     University
//                   </th>
//                   <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
//                     Actions
//                   </th>
//                 </>
//               )}
//               {activeTab === "degrees" && (
//                 <>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Name
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Department
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Duration
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Actions
//                   </th>
//                 </>
//               )}
//               {activeTab === "academicYears" && (
//                 <>
//                   <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
//                     Year
//                   </th>
//                   <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
//                     Degree
//                   </th>
//                   <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
//                     Actions
//                   </th>
//                 </>
//               )}
//               {activeTab === "subjects" && (
//                 <>
//                   <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
//                     Name
//                   </th>
//                   <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
//                     Code
//                   </th>
//                   <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
//                     Degree
//                   </th>
//                   <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
//                     Year
//                   </th>
//                   <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
//                     Actions
//                   </th>
//                 </>
//               )}
//               {activeTab === "tutors" && (
//                 <>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Name
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Email
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Qualifications
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Actions
//                   </th>
//                 </>
//               )}
//               {activeTab === "kuppis" && (
//                 <>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Title
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Tutor
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Price
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Actions
//                   </th>
//                 </>
//               )}
//               {activeTab === "withdrawals" && (
//                 <>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Tutor
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Amount
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Date
//                   </th>
//                   <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
//                     Actions
//                   </th>
//                 </>
//               )}
//             </tr>
//           </thead>
//           <tbody className="text-gray-700 dark:text-gray-300">
//             {data.map((item, index) => (
//               <tr
//                 key={item.id}
//                 className={
//                   index % 2 === 0
//                     ? "bg-gray-50 dark:bg-gray-700/50"
//                     : "bg-white dark:bg-gray-800/50"
//                 }
//               >
//                 {activeTab === "universities" && (
//                   <>
//                     <td className="px-6 py-4">
//                       {item.imageUrl ? (
//                         <img
//                           src={item.imageUrl}
//                           alt={item.name}
//                           className="h-16 w-16 object-cover rounded-2xl"
//                         />
//                       ) : (
//                         <div className="h-16 w-16 bg-gray-200 dark:bg-gray-600 rounded-2xl flex items-center justify-center text-gray-500 dark:text-gray-400 text-xs">
//                           No Image
//                         </div>
//                       )}
//                     </td>
//                     <td className="px-6 py-4 font-medium">{item.name}</td>
//                     <td className="px-6 py-4">{item.location}</td>
//                     <td className="px-6 py-4">
//                       <button
//                         className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "departments" && (
//                   <>
//                     <td className="px-6 py-4 font-medium">{item.name}</td>
//                     <td className="px-6 py-4">{item.university?.name}</td>
//                     <td className="px-6 py-4">
//                       <button
//                         className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "degrees" && (
//                   <>
//                     <td className="px-6 py-4 font-medium">{item.name}</td>
//                     <td className="px-6 py-4">{item.department?.name}</td>
//                     <td className="px-6 py-4">{item.duration} years</td>
//                     <td className="px-6 py-4">
//                       <button
//                         className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "academicYears" && (
//                   <>
//                     <td className="px-6 py-4 font-medium">{item.year}</td>
//                     <td className="px-6 py-4">{item.degree?.name}</td>
//                     <td className="px-6 py-4">
//                       <button
//                         className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "subjects" && (
//                   <>
//                     <td className="px-6 py-4 font-medium">{item.name}</td>
//                     <td className="px-6 py-4">{item.subjectCode}</td>
//                     <td className="px-6 py-4">{item.degree?.name}</td>
//                     <td className="px-6 py-4">{item.academicYear}</td>
//                     <td className="px-6 py-4">
//                       <button
//                         className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "tutors" && (
//                   <>
//                     <td className="px-6 py-4 font-medium">{item.fullName}</td>
//                     <td className="px-6 py-4">{item.email}</td>
//                     <td className="px-6 py-4">{item.qualifications}</td>
//                     <td className="px-6 py-4">
//                       <button
//                         className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
//                         onClick={() => handleVerifyTutor(item.id)}
//                       >
//                         Verify
//                       </button>
//                       <button
//                         className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
//                         onClick={() => handleRejectTutor(item.id)}
//                       >
//                         Reject
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "kuppis" && (
//                   <>
//                     <td className="px-6 py-4 font-medium">{item.title}</td>
//                     <td className="px-6 py-4">{item.tutorFullName || "N/A"}</td>
//                     <td className="px-6 py-4">{item.price} LKR</td>
//                     <td className="px-6 py-4">
//                       <button
//                         className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
//                         onClick={() => handleApproveKuppi(item.id)}
//                       >
//                         Approve
//                       </button>
//                       <button
//                         className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
//                         onClick={() => handleRejectKuppi(item.id)}
//                       >
//                         Reject
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "withdrawals" && (
//                   <>
//                     <td className="px-6 py-4 font-medium">
//                       {item.tutor?.fullName}
//                     </td>
//                     <td className="px-6 py-4">${item.amount}</td>
//                     <td className="px-6 py-4">
//                       {new Date(item.createdAt).toLocaleDateString()}
//                     </td>
//                     <td className="px-6 py-4">
//                       <button
//                         className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
//                         onClick={() => handleApproveWithdrawal(item.id)}
//                       >
//                         Approve
//                       </button>
//                       <button
//                         className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
//                         onClick={() => handleRejectWithdrawal(item.id)}
//                       >
//                         Reject
//                       </button>
//                     </td>
//                   </>
//                 )}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     );
//   };

//   const renderRejectionForm = () => {
//     if (!showRejectionForm) return null;

//     return (
//       <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//         <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
//           <button
//             onClick={() => {
//               setShowRejectionForm(false);
//               setRejectionReason("");
//               setRejectionItemId(null);
//               setRejectionType("");
//             }}
//             className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
//           >
//             ✕
//           </button>

//           <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
//             Rejection Reason
//           </h3>

//           <form onSubmit={handleRejectionSubmit}>
//             <div className="mb-8">
//               <label
//                 className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
//                 htmlFor="rejectionReason"
//               >
//                 Please provide a reason for rejection
//               </label>
//               <textarea
//                 className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl
//                          bg-white dark:bg-gray-700 text-gray-900 dark:text-white
//                          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
//                 id="rejectionReason"
//                 rows="4"
//                 placeholder="Reason for rejection"
//                 value={rejectionReason}
//                 onChange={(e) => setRejectionReason(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="flex justify-end gap-5">
//               <button
//                 type="button"
//                 className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600
//                          text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
//                 onClick={() => {
//                   setShowRejectionForm(false);
//                   setRejectionReason("");
//                   setRejectionItemId(null);
//                   setRejectionType("");
//                 }}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-8 py-4 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700
//                          text-white rounded-2xl font-bold shadow-lg transition-all text-lg"
//               >
//                 Submit Rejection
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div
//       className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30
//                 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
//         <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
//           Admin Panel
//         </h1>

//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
//           <div className="flex flex-wrap gap-2 mb-8">
//             <button
//               className={`py-3 px-6 font-medium text-lg rounded-2xl transition-all ${
//                 activeTab === "universities"
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
//               }`}
//               onClick={() => setActiveTab("universities")}
//             >
//               Universities
//             </button>
//             <button
//               className={`py-3 px-6 font-medium text-lg rounded-2xl transition-all ${
//                 activeTab === "departments"
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
//               }`}
//               onClick={() => setActiveTab("departments")}
//             >
//               Departments
//             </button>
//             <button
//               className={`py-3 px-6 font-medium text-lg rounded-2xl transition-all ${
//                 activeTab === "degrees"
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
//               }`}
//               onClick={() => setActiveTab("degrees")}
//             >
//               Degrees
//             </button>
//             <button
//               className={`py-3 px-6 font-medium text-lg rounded-2xl transition-all ${
//                 activeTab === "academicYears"
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
//               }`}
//               onClick={() => setActiveTab("academicYears")}
//             >
//               Academic Years
//             </button>
//             <button
//               className={`py-3 px-6 font-medium text-lg rounded-2xl transition-all ${
//                 activeTab === "subjects"
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
//               }`}
//               onClick={() => setActiveTab("subjects")}
//             >
//               Subjects
//             </button>
//             <button
//               className={`py-3 px-6 font-medium text-lg rounded-2xl transition-all ${
//                 activeTab === "tutors"
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
//               }`}
//               onClick={() => setActiveTab("tutors")}
//             >
//               Tutor Applications
//             </button>
//             <button
//               className={`py-3 px-6 font-medium text-lg rounded-2xl transition-all ${
//                 activeTab === "kuppis"
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
//               }`}
//               onClick={() => setActiveTab("kuppis")}
//             >
//               Pending Kuppis
//             </button>
//             <button
//               className={`py-3 px-6 font-medium text-lg rounded-2xl transition-all ${
//                 activeTab === "withdrawals"
//                   ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
//               }`}
//               onClick={() => setActiveTab("withdrawals")}
//             >
//               Pending Withdrawals
//             </button>
//           </div>

//           <div className="mb-6 flex justify-end">
//             {activeTab !== "tutors" &&
//               activeTab !== "kuppis" &&
//               activeTab !== "withdrawals" && (
//                 <button
//                   className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700
//                            text-white font-bold py-3 px-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300"
//                   onClick={handleAdd}
//                 >
//                   Add New {activeTab.slice(0, -1)}
//                 </button>
//               )}
//           </div>

//           {renderTable()}
//         </div>
//       </div>
//       {renderForm()}
//       {renderRejectionForm()}
//     </div>
//   );
// };

// export default MasterData;

import React, { useState, useEffect } from "react";
import { adminService } from "../services/adminService";

const MasterData = () => {
  const [activeTab, setActiveTab] = useState("universities");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [rejectionReason, setRejectionReason] = useState("");
  const [showRejectionForm, setShowRejectionForm] = useState(false);
  const [rejectionItemId, setRejectionItemId] = useState(null);
  const [rejectionType, setRejectionType] = useState("");

  // State for related data
  const [universities, setUniversities] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [academicYears, setAcademicYears] = useState([]);

  // State for image upload
  const [universityImage, setUniversityImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  // Fetch data based on active tab
  useEffect(() => {
    fetchData();
    // Fetch related data when needed
    if (
      activeTab === "departments" ||
      activeTab === "degrees" ||
      activeTab === "academicYears" ||
      activeTab === "subjects"
    ) {
      fetchUniversities();
    }
    if (
      activeTab === "degrees" ||
      activeTab === "academicYears" ||
      activeTab === "subjects"
    ) {
      fetchDepartments();
    }
    if (activeTab === "academicYears" || activeTab === "subjects") {
      fetchDegrees();
    }
    if (activeTab === "subjects") {
      fetchAcademicYears();
    }
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      let result;
      switch (activeTab) {
        case "universities":
          result = await adminService.getAllUniversities();
          break;
        case "departments":
          result = await adminService.getAllDepartments();
          break;
        case "degrees":
          result = await adminService.getAllDegrees();
          break;
        case "academicYears":
          result = await adminService.getAllAcademicYears();
          break;
        case "subjects":
          result = await adminService.getAllSubjects();
          break;
        case "tutors":
          result = await adminService.getPendingTutors();
          break;
        case "kuppis":
          result = await adminService.getPendingKuppis();
          break;
        case "withdrawals":
          result = await adminService.getPendingWithdrawals();
          break;
        default:
          result = [];
      }
      // Ensure result is an array before setting state
      if (Array.isArray(result)) {
        setData(result);
      } else if (result && result.data && Array.isArray(result.data)) {
        setData(result.data);
      } else if (result && typeof result === "object") {
        // Check if it's an object with a property that contains an array
        const possibleArrayKeys = ["data", "content", "items", "results"];
        let foundArray = null;
        for (const key of possibleArrayKeys) {
          if (result[key] && Array.isArray(result[key])) {
            foundArray = result[key];
            break;
          }
        }
        if (foundArray) {
          setData(foundArray);
        } else {
          console.error("Unexpected response structure:", result);
          setData([]);
        }
      } else {
        console.error("Response is not an array:", result);
        setData([]);
      }
    } catch (err) {
      setError("Failed to fetch data. Please try again.");
      console.error(err);
      setData([]); // Set to empty array on error to prevent map errors
    } finally {
      setLoading(false);
    }
  };

  // Functions to fetch related data
  const fetchUniversities = async () => {
    try {
      const result = await adminService.getAllUniversities();
      setUniversities(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error("Failed to fetch universities:", err);
      setUniversities([]);
    }
  };

  const fetchDepartments = async () => {
    try {
      const result = await adminService.getAllDepartments();
      setDepartments(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error("Failed to fetch departments:", err);
      setDepartments([]);
    }
  };

  const fetchDegrees = async () => {
    try {
      const result = await adminService.getAllDegrees();
      setDegrees(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error("Failed to fetch degrees:", err);
      setDegrees([]);
    }
  };

  const fetchAcademicYears = async () => {
    try {
      const result = await adminService.getAllAcademicYears();
      setAcademicYears(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error("Failed to fetch academic years:", err);
      setAcademicYears([]);
    }
  };

  const handleAdd = () => {
    setEditingItem(null);
    setFormData(getEmptyFormData());
    setImagePreview(""); // Reset image preview
    setUniversityImage(null); // Reset image
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setImagePreview(item.imageUrl || ""); // Set image preview if exists
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        switch (activeTab) {
          case "universities":
            await adminService.deleteUniversity(id);
            break;
          case "departments":
            await adminService.deleteDepartment(id);
            break;
          case "degrees":
            await adminService.deleteDegree(id);
            break;
          case "academicYears":
            await adminService.deleteAcademicYear(id);
            break;
          case "subjects":
            await adminService.deleteSubject(id);
            break;
          default:
            break;
        }
        fetchData();
      } catch (err) {
        setError("Failed to delete item. Please try again.");
      }
    }
  };

  const handleVerifyTutor = async (id) => {
    try {
      await adminService.verifyTutor(id);
      fetchData();
    } catch (err) {
      setError("Failed to verify tutor. Please try again.");
    }
  };

  const handleRejectTutor = async (id) => {
    if (
      window.confirm("Are you sure you want to reject this tutor application?")
    ) {
      try {
        await adminService.rejectTutor(id);
        fetchData();
      } catch (err) {
        setError("Failed to reject tutor. Please try again.");
      }
    }
  };

  const handleApproveKuppi = async (id) => {
    try {
      await adminService.approveKuppi(id);
      fetchData();
    } catch (err) {
      setError("Failed to approve kuppi. Please try again.");
    }
  };

  const handleRejectKuppi = async (id) => {
    setRejectionItemId(id);
    setRejectionType("kuppi");
    setShowRejectionForm(true);
  };

  const handleApproveWithdrawal = async (id) => {
    try {
      await adminService.approveWithdrawal(id);
      fetchData();
    } catch (err) {
      setError("Failed to approve withdrawal. Please try again.");
    }
  };

  const handleRejectWithdrawal = async (id) => {
    setRejectionItemId(id);
    setRejectionType("withdrawal");
    setShowRejectionForm(true);
  };

  const handleRejectionSubmit = async () => {
    try {
      if (rejectionType === "kuppi") {
        await adminService.rejectKuppi(rejectionItemId, rejectionReason);
      } else if (rejectionType === "withdrawal") {
        await adminService.rejectWithdrawal(rejectionItemId, rejectionReason);
      }
      setShowRejectionForm(false);
      setRejectionReason("");
      setRejectionItemId(null);
      setRejectionType("");
      fetchData();
    } catch (err) {
      setError("Failed to process rejection. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        // Update existing item
        switch (activeTab) {
          case "universities":
            await adminService.updateUniversity(
              editingItem.id,
              formData,
              universityImage,
            );
            break;
          case "departments":
            await adminService.updateDepartment(editingItem.id, formData);
            break;
          case "degrees":
            await adminService.updateDegree(editingItem.id, formData);
            break;
          case "academicYears":
            await adminService.updateAcademicYear(editingItem.id, formData);
            break;
          case "subjects":
            await adminService.updateSubject(editingItem.id, formData);
            break;
          default:
            break;
        }
      } else {
        // Create new item
        switch (activeTab) {
          case "universities":
            await adminService.createUniversity(formData, universityImage);
            break;
          case "departments":
            await adminService.createDepartment(formData);
            break;
          case "degrees":
            await adminService.createDegree(formData);
            break;
          case "academicYears":
            await adminService.createAcademicYear(formData);
            break;
          case "subjects":
            await adminService.createSubject(formData);
            break;
          default:
            break;
        }
      }
      setShowForm(false);
      setImagePreview(""); // Reset image preview
      setUniversityImage(null); // Reset image
      fetchData();
    } catch (err) {
      setError("Failed to save item. Please try again.");
    }
  };

  const getEmptyFormData = () => {
    switch (activeTab) {
      case "universities":
        return {
          name: "",
          description: "",
          location: "",
          imageUrl: "", // Add imageUrl field
        };
      case "departments":
        return { name: "", description: "", universityId: "" };
      case "degrees":
        return { name: "", description: "", departmentId: "", duration: "" };
      case "academicYears":
        return { year: "", degreeId: "" };
      case "subjects":
        return {
          name: "",
          subjectCode: "",
          description: "",
          degreeId: "",
          departmentId: "",
          academicYear: "",
        };
      default:
        return {};
    }
  };

  // Add image handling functions
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUniversityImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const renderForm = () => {
    if (!showForm) return null;

    return (
      <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
          <button
            onClick={() => {
              setShowForm(false);
              setImagePreview(""); // Reset image preview
              setUniversityImage(null); // Reset image
            }}
            className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
          >
            ✕
          </button>

          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            {editingItem
              ? `Edit ${activeTab.slice(0, -1)}`
              : `Add New ${activeTab.slice(0, -1)}`}
          </h3>

          <form onSubmit={handleSubmit}>
            {/* Form fields for each entity type */}
            {activeTab === "universities" && (
              <>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="name"
                    type="text"
                    placeholder="University Name"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="description"
                    placeholder="Description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="location"
                  >
                    Location
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="location"
                    type="text"
                    placeholder="Location"
                    value={formData.location || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="image"
                  >
                    University Image
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {imagePreview && (
                    <div className="mt-4">
                      <img
                        src={imagePreview}
                        alt="University preview"
                        className="h-32 w-32 object-cover rounded-2xl"
                      />
                    </div>
                  )}
                </div>
              </>
            )}
            {activeTab === "departments" && (
              <>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="name"
                    type="text"
                    placeholder="Department Name"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="description"
                    placeholder="Description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="universityId"
                  >
                    University
                  </label>
                  <select
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="universityId"
                    value={formData.universityId || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, universityId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select University</option>
                    {universities.map((university) => (
                      <option key={university.id} value={university.id}>
                        {university.name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
            {activeTab === "degrees" && (
              <>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="name"
                    type="text"
                    placeholder="Degree Name"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="description"
                    placeholder="Description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="departmentId"
                  >
                    Department
                  </label>
                  <select
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="departmentId"
                    value={formData.departmentId || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, departmentId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.id}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="duration"
                  >
                    Duration (years)
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="duration"
                    type="number"
                    placeholder="Duration in years"
                    value={formData.duration || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, duration: e.target.value })
                    }
                  />
                </div>
              </>
            )}
            {activeTab === "academicYears" && (
              <>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="year"
                  >
                    Year
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="year"
                    type="number"
                    placeholder="Academic Year"
                    value={formData.year || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, year: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="degreeId"
                  >
                    Degree
                  </label>
                  <select
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="degreeId"
                    value={formData.degreeId || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, degreeId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select Degree</option>
                    {degrees.map((degree) => (
                      <option key={degree.id} value={degree.id}>
                        {degree.name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
            {activeTab === "subjects" && (
              <>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="name"
                    type="text"
                    placeholder="Subject Name"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="subjectCode"
                  >
                    Subject Code
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="subjectCode"
                    type="text"
                    placeholder="Subject Code"
                    value={formData.subjectCode || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, subjectCode: e.target.value })
                    }
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="description"
                    placeholder="Description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="degreeId"
                  >
                    Degree
                  </label>
                  <select
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="degreeId"
                    value={formData.degreeId || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, degreeId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select Degree</option>
                    {degrees.map((degree) => (
                      <option key={degree.id} value={degree.id}>
                        {degree.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="departmentId"
                  >
                    Department
                  </label>
                  <select
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="departmentId"
                    value={formData.departmentId || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, departmentId: e.target.value })
                    }
                  >
                    <option value="">Select Department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.id}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-6">
                  <label
                    className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                    htmlFor="academicYear"
                  >
                    Academic Year
                  </label>
                  <input
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                    id="academicYear"
                    type="number"
                    placeholder="Academic Year"
                    value={formData.academicYear || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, academicYear: e.target.value })
                    }
                    required
                  />
                </div>
              </>
            )}
            <div className="flex justify-end gap-5">
              <button
                type="button"
                className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 
                         text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
                onClick={() => {
                  setShowForm(false);
                  setImagePreview(""); // Reset image preview
                  setUniversityImage(null); // Reset image
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                         text-white rounded-2xl font-bold shadow-lg transition-all text-lg"
              >
                {editingItem ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const renderTable = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      );
    }
    if (error) {
      return (
        <div className="text-red-500 text-center py-10 font-medium">
          {error}
        </div>
      );
    }
    if (!data || data.length === 0) {
      return (
        <div className="text-gray-500 text-center py-10 text-lg">
          No data found
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <tr>
              {activeTab === "universities" && (
                <>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Image
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Name
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Location
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Actions
                  </th>
                </>
              )}
              {activeTab === "departments" && (
                <>
                  <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
                    Name
                  </th>
                  <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
                    University
                  </th>
                  <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
                    Actions
                  </th>
                </>
              )}
              {activeTab === "degrees" && (
                <>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Name
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Department
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Duration
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Actions
                  </th>
                </>
              )}
              {activeTab === "academicYears" && (
                <>
                  <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
                    Year
                  </th>
                  <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
                    Degree
                  </th>
                  <th className="w-1/3 px-6 py-4 text-left text-lg font-semibold">
                    Actions
                  </th>
                </>
              )}
              {activeTab === "subjects" && (
                <>
                  <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
                    Name
                  </th>
                  <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
                    Code
                  </th>
                  <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
                    Degree
                  </th>
                  <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
                    Year
                  </th>
                  <th className="w-1/5 px-6 py-4 text-left text-lg font-semibold">
                    Actions
                  </th>
                </>
              )}
              {activeTab === "tutors" && (
                <>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Name
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Email
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Qualifications
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Actions
                  </th>
                </>
              )}
              {activeTab === "kuppis" && (
                <>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Title
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Tutor
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Price
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Actions
                  </th>
                </>
              )}
              {activeTab === "withdrawals" && (
                <>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Tutor
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Amount
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Date
                  </th>
                  <th className="w-1/4 px-6 py-4 text-left text-lg font-semibold">
                    Actions
                  </th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            {data.map((item, index) => (
              <tr
                key={item.id}
                className={
                  index % 2 === 0
                    ? "bg-gray-50 dark:bg-gray-700/50"
                    : "bg-white dark:bg-gray-800/50"
                }
              >
                {activeTab === "universities" && (
                  <>
                    <td className="px-6 py-4">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-16 w-16 object-cover rounded-2xl"
                        />
                      ) : (
                        <div className="h-16 w-16 bg-gray-200 dark:bg-gray-600 rounded-2xl flex items-center justify-center text-gray-500 dark:text-gray-400 text-xs">
                          No Image
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4">{item.location}</td>
                    <td className="px-6 py-4">
                      <button
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "departments" && (
                  <>
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4">{item.university?.name}</td>
                    <td className="px-6 py-4">
                      <button
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "degrees" && (
                  <>
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4">{item.department?.name}</td>
                    <td className="px-6 py-4">{item.duration} years</td>
                    <td className="px-6 py-4">
                      <button
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "academicYears" && (
                  <>
                    <td className="px-6 py-4 font-medium">{item.year}</td>
                    <td className="px-6 py-4">{item.degree?.name}</td>
                    <td className="px-6 py-4">
                      <button
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "subjects" && (
                  <>
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4">{item.subjectCode}</td>
                    <td className="px-6 py-4">{item.degree?.name}</td>
                    <td className="px-6 py-4">{item.academicYear}</td>
                    <td className="px-6 py-4">
                      <button
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "tutors" && (
                  <>
                    <td className="px-6 py-4 font-medium">{item.fullName}</td>
                    <td className="px-6 py-4">{item.email}</td>
                    <td className="px-6 py-4">{item.qualifications}</td>
                    <td className="px-6 py-4">
                      <button
                        className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
                        onClick={() => handleVerifyTutor(item.id)}
                      >
                        Verify
                      </button>
                      <button
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
                        onClick={() => handleRejectTutor(item.id)}
                      >
                        Reject
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "kuppis" && (
                  <>
                    <td className="px-6 py-4 font-medium">{item.title}</td>
                    <td className="px-6 py-4">{item.tutorFullName || "N/A"}</td>
                    <td className="px-6 py-4">{item.price} LKR</td>
                    <td className="px-6 py-4">
                      <button
                        className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
                        onClick={() => handleApproveKuppi(item.id)}
                      >
                        Approve
                      </button>
                      <button
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
                        onClick={() => handleRejectKuppi(item.id)}
                      >
                        Reject
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "withdrawals" && (
                  <>
                    <td className="px-6 py-4 font-medium">
                      {item.tutor?.fullName}
                    </td>
                    <td className="px-6 py-4">${item.amount}</td>
                    <td className="px-6 py-4">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-2 px-4 rounded-xl mr-2 transition-all"
                        onClick={() => handleApproveWithdrawal(item.id)}
                      >
                        Approve
                      </button>
                      <button
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all"
                        onClick={() => handleRejectWithdrawal(item.id)}
                      >
                        Reject
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderRejectionForm = () => {
    if (!showRejectionForm) return null;

    return (
      <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-10 relative">
          <button
            onClick={() => {
              setShowRejectionForm(false);
              setRejectionReason("");
              setRejectionItemId(null);
              setRejectionType("");
            }}
            className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
          >
            ✕
          </button>

          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Rejection Reason
          </h3>

          <form onSubmit={handleRejectionSubmit}>
            <div className="mb-8">
              <label
                className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 text-lg"
                htmlFor="rejectionReason"
              >
                Please provide a reason for rejection
              </label>
              <textarea
                className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                         bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
                id="rejectionReason"
                rows="4"
                placeholder="Reason for rejection"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-end gap-5">
              <button
                type="button"
                className="px-8 py-4 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 
                         text-gray-800 dark:text-gray-200 rounded-2xl font-bold transition-colors text-lg"
                onClick={() => {
                  setShowRejectionForm(false);
                  setRejectionReason("");
                  setRejectionItemId(null);
                  setRejectionType("");
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 
                         text-white rounded-2xl font-bold shadow-lg transition-all text-lg"
              >
                Submit Rejection
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const tabs = [
    { id: "universities", label: "Universities", icon: "🏛️" },
    { id: "departments", label: "Departments", icon: "🏢" },
    { id: "degrees", label: "Degrees", icon: "🎓" },
    { id: "academicYears", label: "Academic Years", icon: "📅" },
    { id: "subjects", label: "Subjects", icon: "📚" },
    { id: "tutors", label: "Tutor Applications", icon: "👨‍🏫" },
    { id: "kuppis", label: "Pending Kuppis", icon: "📖" },
    { id: "withdrawals", label: "Pending Withdrawals", icon: "💰" },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 
                dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
          Admin Panel
        </h1>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 mb-8 border border-gray-200/50 dark:border-gray-700/50">
          {/* Improved Tab Layout */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`py-3 px-4 font-medium text-base rounded-2xl transition-all flex flex-col items-center justify-center ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="text-2xl mb-1">{tab.icon}</span>
                <span className="text-center">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="mb-6 flex justify-end">
            {activeTab !== "tutors" &&
              activeTab !== "kuppis" &&
              activeTab !== "withdrawals" && (
                <button
                  className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 
                           text-white font-bold py-3 px-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center"
                  onClick={handleAdd}
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Add New {activeTab.slice(0, -1)}
                </button>
              )}
          </div>

          {renderTable()}
        </div>
      </div>
      {renderForm()}
      {renderRejectionForm()}
    </div>
  );
};

export default MasterData;
