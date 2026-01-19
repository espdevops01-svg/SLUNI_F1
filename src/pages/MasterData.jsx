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

// // //   // Fetch data based on active tab
// // //   useEffect(() => {
// // //     fetchData();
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
// // //         default:
// // //           result = [];
// // //       }
// // //       setData(result);
// // //     } catch (err) {
// // //       setError("Failed to fetch data. Please try again.");
// // //       console.error(err);
// // //     } finally {
// // //       setLoading(false);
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
// // //         console.error(err);
// // //       }
// // //     }
// // //   };

// // //   const handleVerifyTutor = async (id) => {
// // //     try {
// // //       await adminService.verifyTutor(id);
// // //       fetchData();
// // //     } catch (err) {
// // //       setError("Failed to verify tutor. Please try again.");
// // //       console.error(err);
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
// // //         console.error(err);
// // //       }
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
// // //       console.error(err);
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
// // //                     {/* This would need to be populated with actual universities */}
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
// // //                     {/* This would need to be populated with actual departments */}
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
// // //                     {/* This would need to be populated with actual degrees */}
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
// // //                     {/* This would need to be populated with actual degrees */}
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
// // //                     {/* This would need to be populated with actual departments */}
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

// // //     if (data.length === 0) {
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
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     );
// // //   };

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // //         Master Data Management
// // //       </h1>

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
// // //       </div>

// // //       <div className="mb-4 flex justify-end">
// // //         {activeTab !== "tutors" && (
// // //           <button
// // //             className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
// // //             onClick={handleAdd}
// // //           >
// // //             Add New {activeTab.slice(0, -1)}
// // //           </button>
// // //         )}
// // //       </div>

// // //       {renderTable()}
// // //       {renderForm()}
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

// //   // Fetch data based on active tab
// //   useEffect(() => {
// //     fetchData();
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
// //       setData(result);
// //     } catch (err) {
// //       setError("Failed to fetch data. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleAdd = () => {
// //     setEditingItem(null);
// //     setFormData(getEmptyFormData());
// //     setShowForm(true);
// //   };

// //   const handleEdit = (item) => {
// //     setEditingItem(item);
// //     setFormData(item);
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
// //         console.error(err);
// //       }
// //     }
// //   };

// //   const handleVerifyTutor = async (id) => {
// //     try {
// //       await adminService.verifyTutor(id);
// //       fetchData();
// //     } catch (err) {
// //       setError("Failed to verify tutor. Please try again.");
// //       console.error(err);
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
// //         console.error(err);
// //       }
// //     }
// //   };

// //   const handleApproveKuppi = async (id) => {
// //     try {
// //       await adminService.approveKuppi(id);
// //       fetchData();
// //     } catch (err) {
// //       setError("Failed to approve kuppi. Please try again.");
// //       console.error(err);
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
// //       console.error(err);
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
// //       console.error(err);
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       if (editingItem) {
// //         // Update existing item
// //         switch (activeTab) {
// //           case "universities":
// //             await adminService.updateUniversity(editingItem.id, formData);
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
// //             await adminService.createUniversity(formData);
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
// //       fetchData();
// //     } catch (err) {
// //       setError("Failed to save item. Please try again.");
// //       console.error(err);
// //     }
// //   };

// //   const getEmptyFormData = () => {
// //     switch (activeTab) {
// //       case "universities":
// //         return { name: "", description: "", location: "" };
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
// //               </>
// //             )}

// //             {/* Add other entity forms as needed */}

// //             <div className="flex justify-end">
// //               <button
// //                 type="button"
// //                 className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
// //                 onClick={() => setShowForm(false)}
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

// //     if (data.length === 0) {
// //       return <div className="text-gray-500">No data found</div>;
// //     }

// //     return (
// //       <div className="overflow-x-auto">
// //         <table className="min-w-full bg-white">
// //           <thead className="bg-gray-800 text-white">
// //             <tr>
// //               {activeTab === "universities" && (
// //                 <>
// //                   <th className="w-1/3 px-4 py-2">Name</th>
// //                   <th className="w-1/3 px-4 py-2">Location</th>
// //                   <th className="w-1/3 px-4 py-2">Actions</th>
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
// //                     <td className="border px-4 py-2">{item.tutor?.fullName}</td>
// //                     <td className="border px-4 py-2">${item.price}</td>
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
// //                 {/* Add other entity table rows as needed */}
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

// // src/pages/MasterData.js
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
//       setData(result);
//     } catch (err) {
//       setError("Failed to fetch data. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Functions to fetch related data
//   const fetchUniversities = async () => {
//     try {
//       const result = await adminService.getAllUniversities();
//       setUniversities(result);
//     } catch (err) {
//       console.error("Failed to fetch universities:", err);
//     }
//   };

//   const fetchDepartments = async () => {
//     try {
//       const result = await adminService.getAllDepartments();
//       setDepartments(result);
//     } catch (err) {
//       console.error("Failed to fetch departments:", err);
//     }
//   };

//   const fetchDegrees = async () => {
//     try {
//       const result = await adminService.getAllDegrees();
//       setDegrees(result);
//     } catch (err) {
//       console.error("Failed to fetch degrees:", err);
//     }
//   };

//   const fetchAcademicYears = async () => {
//     try {
//       const result = await adminService.getAllAcademicYears();
//       setAcademicYears(result);
//     } catch (err) {
//       console.error("Failed to fetch academic years:", err);
//     }
//   };

//   const handleAdd = () => {
//     setEditingItem(null);
//     setFormData(getEmptyFormData());
//     setShowForm(true);
//   };

//   const handleEdit = (item) => {
//     setEditingItem(item);
//     setFormData(item);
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
//         console.error(err);
//       }
//     }
//   };

//   const handleVerifyTutor = async (id) => {
//     try {
//       await adminService.verifyTutor(id);
//       fetchData();
//     } catch (err) {
//       setError("Failed to verify tutor. Please try again.");
//       console.error(err);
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
//         console.error(err);
//       }
//     }
//   };

//   const handleApproveKuppi = async (id) => {
//     try {
//       await adminService.approveKuppi(id);
//       fetchData();
//     } catch (err) {
//       setError("Failed to approve kuppi. Please try again.");
//       console.error(err);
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
//       console.error(err);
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
//       console.error(err);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingItem) {
//         // Update existing item
//         switch (activeTab) {
//           case "universities":
//             await adminService.updateUniversity(editingItem.id, formData);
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
//             await adminService.createUniversity(formData);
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
//       fetchData();
//     } catch (err) {
//       setError("Failed to save item. Please try again.");
//       console.error(err);
//     }
//   };

//   const getEmptyFormData = () => {
//     switch (activeTab) {
//       case "universities":
//         return { name: "", description: "", location: "" };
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

//   const renderForm = () => {
//     if (!showForm) return null;

//     return (
//       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
//         <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
//           <h3 className="text-lg font-bold text-gray-900 mb-4">
//             {editingItem
//               ? `Edit ${activeTab.slice(0, -1)}`
//               : `Add New ${activeTab.slice(0, -1)}`}
//           </h3>
//           <form onSubmit={handleSubmit}>
//             {/* Form fields for each entity type */}
//             {activeTab === "universities" && (
//               <>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="name"
//                   >
//                     Name
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="description"
//                   >
//                     Description
//                   </label>
//                   <textarea
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                     id="description"
//                     placeholder="Description"
//                     value={formData.description || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="location"
//                   >
//                     Location
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                     id="location"
//                     type="text"
//                     placeholder="Location"
//                     value={formData.location || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, location: e.target.value })
//                     }
//                   />
//                 </div>
//               </>
//             )}

//             {activeTab === "departments" && (
//               <>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="name"
//                   >
//                     Name
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="description"
//                   >
//                     Description
//                   </label>
//                   <textarea
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                     id="description"
//                     placeholder="Description"
//                     value={formData.description || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="universityId"
//                   >
//                     University
//                   </label>
//                   <select
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="name"
//                   >
//                     Name
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="description"
//                   >
//                     Description
//                   </label>
//                   <textarea
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                     id="description"
//                     placeholder="Description"
//                     value={formData.description || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="departmentId"
//                   >
//                     Department
//                   </label>
//                   <select
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="duration"
//                   >
//                     Duration (years)
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="year"
//                   >
//                     Year
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="degreeId"
//                   >
//                     Degree
//                   </label>
//                   <select
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="name"
//                   >
//                     Name
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="subjectCode"
//                   >
//                     Subject Code
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                     id="subjectCode"
//                     type="text"
//                     placeholder="Subject Code"
//                     value={formData.subjectCode || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, subjectCode: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="description"
//                   >
//                     Description
//                   </label>
//                   <textarea
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                     id="description"
//                     placeholder="Description"
//                     value={formData.description || ""}
//                     onChange={(e) =>
//                       setFormData({ ...formData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="degreeId"
//                   >
//                     Degree
//                   </label>
//                   <select
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="departmentId"
//                   >
//                     Department
//                   </label>
//                   <select
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
//                 <div className="mb-4">
//                   <label
//                     className="block text-gray-700 text-sm font-bold mb-2"
//                     htmlFor="academicYear"
//                   >
//                     Academic Year
//                   </label>
//                   <input
//                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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

//             <div className="flex justify-end">
//               <button
//                 type="button"
//                 className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
//                 onClick={() => setShowForm(false)}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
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
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//         </div>
//       );
//     }

//     if (error) {
//       return <div className="text-red-500">{error}</div>;
//     }

//     if (data.length === 0) {
//       return <div className="text-gray-500">No data found</div>;
//     }

//     return (
//       <div className="overflow-x-auto">
//         <table className="min-w-full bg-white">
//           <thead className="bg-gray-800 text-white">
//             <tr>
//               {activeTab === "universities" && (
//                 <>
//                   <th className="w-1/3 px-4 py-2">Name</th>
//                   <th className="w-1/3 px-4 py-2">Location</th>
//                   <th className="w-1/3 px-4 py-2">Actions</th>
//                 </>
//               )}
//               {activeTab === "departments" && (
//                 <>
//                   <th className="w-1/3 px-4 py-2">Name</th>
//                   <th className="w-1/3 px-4 py-2">University</th>
//                   <th className="w-1/3 px-4 py-2">Actions</th>
//                 </>
//               )}
//               {activeTab === "degrees" && (
//                 <>
//                   <th className="w-1/4 px-4 py-2">Name</th>
//                   <th className="w-1/4 px-4 py-2">Department</th>
//                   <th className="w-1/4 px-4 py-2">Duration</th>
//                   <th className="w-1/4 px-4 py-2">Actions</th>
//                 </>
//               )}
//               {activeTab === "academicYears" && (
//                 <>
//                   <th className="w-1/3 px-4 py-2">Year</th>
//                   <th className="w-1/3 px-4 py-2">Degree</th>
//                   <th className="w-1/3 px-4 py-2">Actions</th>
//                 </>
//               )}
//               {activeTab === "subjects" && (
//                 <>
//                   <th className="w-1/5 px-4 py-2">Name</th>
//                   <th className="w-1/5 px-4 py-2">Code</th>
//                   <th className="w-1/5 px-4 py-2">Degree</th>
//                   <th className="w-1/5 px-4 py-2">Year</th>
//                   <th className="w-1/5 px-4 py-2">Actions</th>
//                 </>
//               )}
//               {activeTab === "tutors" && (
//                 <>
//                   <th className="w-1/4 px-4 py-2">Name</th>
//                   <th className="w-1/4 px-4 py-2">Email</th>
//                   <th className="w-1/4 px-4 py-2">Qualifications</th>
//                   <th className="w-1/4 px-4 py-2">Actions</th>
//                 </>
//               )}
//               {activeTab === "kuppis" && (
//                 <>
//                   <th className="w-1/4 px-4 py-2">Title</th>
//                   <th className="w-1/4 px-4 py-2">Tutor</th>
//                   <th className="w-1/4 px-4 py-2">Price</th>
//                   <th className="w-1/4 px-4 py-2">Actions</th>
//                 </>
//               )}
//               {activeTab === "withdrawals" && (
//                 <>
//                   <th className="w-1/4 px-4 py-2">Tutor</th>
//                   <th className="w-1/4 px-4 py-2">Amount</th>
//                   <th className="w-1/4 px-4 py-2">Date</th>
//                   <th className="w-1/4 px-4 py-2">Actions</th>
//                 </>
//               )}
//             </tr>
//           </thead>
//           <tbody className="text-gray-700">
//             {data.map((item) => (
//               <tr key={item.id} className="bg-gray-100">
//                 {activeTab === "universities" && (
//                   <>
//                     <td className="border px-4 py-2">{item.name}</td>
//                     <td className="border px-4 py-2">{item.location}</td>
//                     <td className="border px-4 py-2">
//                       <button
//                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "departments" && (
//                   <>
//                     <td className="border px-4 py-2">{item.name}</td>
//                     <td className="border px-4 py-2">
//                       {item.university?.name}
//                     </td>
//                     <td className="border px-4 py-2">
//                       <button
//                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "degrees" && (
//                   <>
//                     <td className="border px-4 py-2">{item.name}</td>
//                     <td className="border px-4 py-2">
//                       {item.department?.name}
//                     </td>
//                     <td className="border px-4 py-2">{item.duration} years</td>
//                     <td className="border px-4 py-2">
//                       <button
//                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "academicYears" && (
//                   <>
//                     <td className="border px-4 py-2">{item.year}</td>
//                     <td className="border px-4 py-2">{item.degree?.name}</td>
//                     <td className="border px-4 py-2">
//                       <button
//                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "subjects" && (
//                   <>
//                     <td className="border px-4 py-2">{item.name}</td>
//                     <td className="border px-4 py-2">{item.subjectCode}</td>
//                     <td className="border px-4 py-2">{item.degree?.name}</td>
//                     <td className="border px-4 py-2">{item.academicYear}</td>
//                     <td className="border px-4 py-2">
//                       <button
//                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "tutors" && (
//                   <>
//                     <td className="border px-4 py-2">{item.fullName}</td>
//                     <td className="border px-4 py-2">{item.email}</td>
//                     <td className="border px-4 py-2">{item.qualifications}</td>
//                     <td className="border px-4 py-2">
//                       <button
//                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
//                         onClick={() => handleVerifyTutor(item.id)}
//                       >
//                         Verify
//                       </button>
//                       <button
//                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
//                         onClick={() => handleRejectTutor(item.id)}
//                       >
//                         Reject
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "kuppis" && (
//                   <>
//                     <td className="border px-4 py-2">{item.title}</td>
//                     <td className="border px-4 py-2">{item.tutor?.fullName}</td>
//                     <td className="border px-4 py-2">${item.price}</td>
//                     <td className="border px-4 py-2">
//                       <button
//                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
//                         onClick={() => handleApproveKuppi(item.id)}
//                       >
//                         Approve
//                       </button>
//                       <button
//                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
//                         onClick={() => handleRejectKuppi(item.id)}
//                       >
//                         Reject
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {activeTab === "withdrawals" && (
//                   <>
//                     <td className="border px-4 py-2">{item.tutor?.fullName}</td>
//                     <td className="border px-4 py-2">${item.amount}</td>
//                     <td className="border px-4 py-2">
//                       {new Date(item.createdAt).toLocaleDateString()}
//                     </td>
//                     <td className="border px-4 py-2">
//                       <button
//                         className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
//                         onClick={() => handleApproveWithdrawal(item.id)}
//                       >
//                         Approve
//                       </button>
//                       <button
//                         className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
//                         onClick={() => handleRejectWithdrawal(item.id)}
//                       >
//                         Reject
//                       </button>
//                     </td>
//                   </>
//                 )}
//                 {/* Add other entity table rows as needed */}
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
//       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
//         <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
//           <h3 className="text-lg font-bold text-gray-900 mb-4">
//             Rejection Reason
//           </h3>
//           <form onSubmit={handleRejectionSubmit}>
//             <div className="mb-4">
//               <label
//                 className="block text-gray-700 text-sm font-bold mb-2"
//                 htmlFor="rejectionReason"
//               >
//                 Please provide a reason for rejection
//               </label>
//               <textarea
//                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                 id="rejectionReason"
//                 rows="4"
//                 placeholder="Reason for rejection"
//                 value={rejectionReason}
//                 onChange={(e) => setRejectionReason(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="flex justify-end">
//               <button
//                 type="button"
//                 className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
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
//                 className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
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
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Panel</h1>

//       <div className="flex border-b border-gray-200 mb-6">
//         <button
//           className={`py-2 px-4 font-medium text-sm ${
//             activeTab === "universities"
//               ? "border-b-2 border-blue-500 text-blue-600"
//               : "text-gray-500 hover:text-gray-700"
//           }`}
//           onClick={() => setActiveTab("universities")}
//         >
//           Universities
//         </button>
//         <button
//           className={`py-2 px-4 font-medium text-sm ${
//             activeTab === "departments"
//               ? "border-b-2 border-blue-500 text-blue-600"
//               : "text-gray-500 hover:text-gray-700"
//           }`}
//           onClick={() => setActiveTab("departments")}
//         >
//           Departments
//         </button>
//         <button
//           className={`py-2 px-4 font-medium text-sm ${
//             activeTab === "degrees"
//               ? "border-b-2 border-blue-500 text-blue-600"
//               : "text-gray-500 hover:text-gray-700"
//           }`}
//           onClick={() => setActiveTab("degrees")}
//         >
//           Degrees
//         </button>
//         <button
//           className={`py-2 px-4 font-medium text-sm ${
//             activeTab === "academicYears"
//               ? "border-b-2 border-blue-500 text-blue-600"
//               : "text-gray-500 hover:text-gray-700"
//           }`}
//           onClick={() => setActiveTab("academicYears")}
//         >
//           Academic Years
//         </button>
//         <button
//           className={`py-2 px-4 font-medium text-sm ${
//             activeTab === "subjects"
//               ? "border-b-2 border-blue-500 text-blue-600"
//               : "text-gray-500 hover:text-gray-700"
//           }`}
//           onClick={() => setActiveTab("subjects")}
//         >
//           Subjects
//         </button>
//         <button
//           className={`py-2 px-4 font-medium text-sm ${
//             activeTab === "tutors"
//               ? "border-b-2 border-blue-500 text-blue-600"
//               : "text-gray-500 hover:text-gray-700"
//           }`}
//           onClick={() => setActiveTab("tutors")}
//         >
//           Tutor Applications
//         </button>
//         <button
//           className={`py-2 px-4 font-medium text-sm ${
//             activeTab === "kuppis"
//               ? "border-b-2 border-blue-500 text-blue-600"
//               : "text-gray-500 hover:text-gray-700"
//           }`}
//           onClick={() => setActiveTab("kuppis")}
//         >
//           Pending Kuppis
//         </button>
//         <button
//           className={`py-2 px-4 font-medium text-sm ${
//             activeTab === "withdrawals"
//               ? "border-b-2 border-blue-500 text-blue-600"
//               : "text-gray-500 hover:text-gray-700"
//           }`}
//           onClick={() => setActiveTab("withdrawals")}
//         >
//           Pending Withdrawals
//         </button>
//       </div>

//       <div className="mb-4 flex justify-end">
//         {activeTab !== "tutors" &&
//           activeTab !== "kuppis" &&
//           activeTab !== "withdrawals" && (
//             <button
//               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//               onClick={handleAdd}
//             >
//               Add New {activeTab.slice(0, -1)}
//             </button>
//           )}
//       </div>

//       {renderTable()}
//       {renderForm()}
//       {renderRejectionForm()}
//     </div>
//   );
// };

// export default MasterData;

// src/pages/MasterData.js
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
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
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
            await adminService.updateUniversity(editingItem.id, formData);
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
            await adminService.createUniversity(formData);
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
      fetchData();
    } catch (err) {
      setError("Failed to save item. Please try again.");
    }
  };

  const getEmptyFormData = () => {
    switch (activeTab) {
      case "universities":
        return { name: "", description: "", location: "" };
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

  const renderForm = () => {
    if (!showForm) return null;

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {editingItem
              ? `Edit ${activeTab.slice(0, -1)}`
              : `Add New ${activeTab.slice(0, -1)}`}
          </h3>
          <form onSubmit={handleSubmit}>
            {/* Form fields for each entity type */}
            {activeTab === "universities" && (
              <>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="description"
                    placeholder="Description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="location"
                  >
                    Location
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="location"
                    type="text"
                    placeholder="Location"
                    value={formData.location || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  />
                </div>
              </>
            )}

            {activeTab === "departments" && (
              <>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="description"
                    placeholder="Description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="universityId"
                  >
                    University
                  </label>
                  <select
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="description"
                    placeholder="Description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="departmentId"
                  >
                    Department
                  </label>
                  <select
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="duration"
                  >
                    Duration (years)
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="year"
                  >
                    Year
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="degreeId"
                  >
                    Degree
                  </label>
                  <select
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="subjectCode"
                  >
                    Subject Code
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="subjectCode"
                    type="text"
                    placeholder="Subject Code"
                    value={formData.subjectCode || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, subjectCode: e.target.value })
                    }
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="description"
                    placeholder="Description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="degreeId"
                  >
                    Degree
                  </label>
                  <select
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="departmentId"
                  >
                    Department
                  </label>
                  <select
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="academicYear"
                  >
                    Academic Year
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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

            <div className="flex justify-end">
              <button
                type="button"
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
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
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      );
    }

    if (error) {
      return <div className="text-red-500">{error}</div>;
    }

    if (!data || data.length === 0) {
      return <div className="text-gray-500">No data found</div>;
    }

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-800 text-white">
            <tr>
              {activeTab === "universities" && (
                <>
                  <th className="w-1/3 px-4 py-2">Name</th>
                  <th className="w-1/3 px-4 py-2">Location</th>
                  <th className="w-1/3 px-4 py-2">Actions</th>
                </>
              )}
              {activeTab === "departments" && (
                <>
                  <th className="w-1/3 px-4 py-2">Name</th>
                  <th className="w-1/3 px-4 py-2">University</th>
                  <th className="w-1/3 px-4 py-2">Actions</th>
                </>
              )}
              {activeTab === "degrees" && (
                <>
                  <th className="w-1/4 px-4 py-2">Name</th>
                  <th className="w-1/4 px-4 py-2">Department</th>
                  <th className="w-1/4 px-4 py-2">Duration</th>
                  <th className="w-1/4 px-4 py-2">Actions</th>
                </>
              )}
              {activeTab === "academicYears" && (
                <>
                  <th className="w-1/3 px-4 py-2">Year</th>
                  <th className="w-1/3 px-4 py-2">Degree</th>
                  <th className="w-1/3 px-4 py-2">Actions</th>
                </>
              )}
              {activeTab === "subjects" && (
                <>
                  <th className="w-1/5 px-4 py-2">Name</th>
                  <th className="w-1/5 px-4 py-2">Code</th>
                  <th className="w-1/5 px-4 py-2">Degree</th>
                  <th className="w-1/5 px-4 py-2">Year</th>
                  <th className="w-1/5 px-4 py-2">Actions</th>
                </>
              )}
              {activeTab === "tutors" && (
                <>
                  <th className="w-1/4 px-4 py-2">Name</th>
                  <th className="w-1/4 px-4 py-2">Email</th>
                  <th className="w-1/4 px-4 py-2">Qualifications</th>
                  <th className="w-1/4 px-4 py-2">Actions</th>
                </>
              )}
              {activeTab === "kuppis" && (
                <>
                  <th className="w-1/4 px-4 py-2">Title</th>
                  <th className="w-1/4 px-4 py-2">Tutor</th>
                  <th className="w-1/4 px-4 py-2">Price</th>
                  <th className="w-1/4 px-4 py-2">Actions</th>
                </>
              )}
              {activeTab === "withdrawals" && (
                <>
                  <th className="w-1/4 px-4 py-2">Tutor</th>
                  <th className="w-1/4 px-4 py-2">Amount</th>
                  <th className="w-1/4 px-4 py-2">Date</th>
                  <th className="w-1/4 px-4 py-2">Actions</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {data.map((item) => (
              <tr key={item.id} className="bg-gray-100">
                {activeTab === "universities" && (
                  <>
                    <td className="border px-4 py-2">{item.name}</td>
                    <td className="border px-4 py-2">{item.location}</td>
                    <td className="border px-4 py-2">
                      <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "departments" && (
                  <>
                    <td className="border px-4 py-2">{item.name}</td>
                    <td className="border px-4 py-2">
                      {item.university?.name}
                    </td>
                    <td className="border px-4 py-2">
                      <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "degrees" && (
                  <>
                    <td className="border px-4 py-2">{item.name}</td>
                    <td className="border px-4 py-2">
                      {item.department?.name}
                    </td>
                    <td className="border px-4 py-2">{item.duration} years</td>
                    <td className="border px-4 py-2">
                      <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "academicYears" && (
                  <>
                    <td className="border px-4 py-2">{item.year}</td>
                    <td className="border px-4 py-2">{item.degree?.name}</td>
                    <td className="border px-4 py-2">
                      <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "subjects" && (
                  <>
                    <td className="border px-4 py-2">{item.name}</td>
                    <td className="border px-4 py-2">{item.subjectCode}</td>
                    <td className="border px-4 py-2">{item.degree?.name}</td>
                    <td className="border px-4 py-2">{item.academicYear}</td>
                    <td className="border px-4 py-2">
                      <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "tutors" && (
                  <>
                    <td className="border px-4 py-2">{item.fullName}</td>
                    <td className="border px-4 py-2">{item.email}</td>
                    <td className="border px-4 py-2">{item.qualifications}</td>
                    <td className="border px-4 py-2">
                      <button
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleVerifyTutor(item.id)}
                      >
                        Verify
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleRejectTutor(item.id)}
                      >
                        Reject
                      </button>
                    </td>
                  </>
                )}
                {/* {activeTab === "kuppis" && (
                  <>
                    <td className="border px-4 py-2">{item.title}</td>
                    <td className="border px-4 py-2">{item.tutor?.fullName}</td>
                    <td className="border px-4 py-2">${item.price}</td>
                    <td className="border px-4 py-2">
                      <button
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleApproveKuppi(item.id)}
                      >
                        Approve
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleRejectKuppi(item.id)}
                      >
                        Reject
                      </button>
                    </td>
                  </>
                )} */}
                {activeTab === "kuppis" && (
                  <>
                    <td className="border px-4 py-2">{item.title}</td>
                    <td className="border px-4 py-2">
                      {item.tutorFullName || "N/A"}
                    </td>
                    <td className="border px-4 py-2">{item.price} LKR</td>{" "}
                    {/* also fixed $ → LKR */}
                    <td className="border px-4 py-2">
                      <button
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleApproveKuppi(item.id)}
                      >
                        Approve
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleRejectKuppi(item.id)}
                      >
                        Reject
                      </button>
                    </td>
                  </>
                )}
                {activeTab === "withdrawals" && (
                  <>
                    <td className="border px-4 py-2">{item.tutor?.fullName}</td>
                    <td className="border px-4 py-2">${item.amount}</td>
                    <td className="border px-4 py-2">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="border px-4 py-2">
                      <button
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                        onClick={() => handleApproveWithdrawal(item.id)}
                      >
                        Approve
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                        onClick={() => handleRejectWithdrawal(item.id)}
                      >
                        Reject
                      </button>
                    </td>
                  </>
                )}
                {/* Add other entity table rows as needed */}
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
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Rejection Reason
          </h3>
          <form onSubmit={handleRejectionSubmit}>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="rejectionReason"
              >
                Please provide a reason for rejection
              </label>
              <textarea
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="rejectionReason"
                rows="4"
                placeholder="Reason for rejection"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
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
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                Submit Rejection
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Panel</h1>

      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === "universities"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("universities")}
        >
          Universities
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === "departments"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("departments")}
        >
          Departments
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === "degrees"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("degrees")}
        >
          Degrees
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === "academicYears"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("academicYears")}
        >
          Academic Years
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === "subjects"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("subjects")}
        >
          Subjects
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === "tutors"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("tutors")}
        >
          Tutor Applications
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === "kuppis"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("kuppis")}
        >
          Pending Kuppis
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm ${
            activeTab === "withdrawals"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("withdrawals")}
        >
          Pending Withdrawals
        </button>
      </div>

      <div className="mb-4 flex justify-end">
        {activeTab !== "tutors" &&
          activeTab !== "kuppis" &&
          activeTab !== "withdrawals" && (
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              onClick={handleAdd}
            >
              Add New {activeTab.slice(0, -1)}
            </button>
          )}
      </div>

      {renderTable()}
      {renderForm()}
      {renderRejectionForm()}
    </div>
  );
};

export default MasterData;
