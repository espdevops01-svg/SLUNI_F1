// // // // // // // src/pages/ExploreKuppis.jsx
// // // // // // import React, { useState, useEffect } from "react";
// // // // // // import { Link } from "react-router-dom";
// // // // // // import studentService from "../services/studentService";
// // // // // // import LoadingSpinner from "../components/LoadingSpinner";

// // // // // // const ExploreKuppis = () => {
// // // // // //   const [kuppis, setKuppis] = useState([]);
// // // // // //   const [universities, setUniversities] = useState([]);
// // // // // //   const [departments, setDepartments] = useState([]);
// // // // // //   const [degrees, setDegrees] = useState([]);
// // // // // //   const [subjects, setSubjects] = useState([]);
// // // // // //   const [loading, setLoading] = useState(true);
// // // // // //   const [error, setError] = useState("");

// // // // // //   const [filters, setFilters] = useState({
// // // // // //     universityId: "",
// // // // // //     departmentId: "",
// // // // // //     degreeId: "",
// // // // // //     academicYear: "",
// // // // // //     subjectId: "",
// // // // // //   });

// // // // // //   useEffect(() => {
// // // // // //     fetchUniversities();
// // // // // //     fetchKuppis();
// // // // // //   }, []);

// // // // // //   useEffect(() => {
// // // // // //     if (filters.universityId) {
// // // // // //       fetchDepartments(filters.universityId);
// // // // // //     } else {
// // // // // //       setDepartments([]);
// // // // // //       setDegrees([]);
// // // // // //       setSubjects([]);
// // // // // //       setFilters((prev) => ({
// // // // // //         ...prev,
// // // // // //         departmentId: "",
// // // // // //         degreeId: "",
// // // // // //         subjectId: "",
// // // // // //       }));
// // // // // //     }
// // // // // //   }, [filters.universityId]);

// // // // // //   useEffect(() => {
// // // // // //     if (filters.departmentId) {
// // // // // //       fetchDegrees(filters.departmentId);
// // // // // //     } else {
// // // // // //       setDegrees([]);
// // // // // //       setSubjects([]);
// // // // // //       setFilters((prev) => ({
// // // // // //         ...prev,
// // // // // //         degreeId: "",
// // // // // //         subjectId: "",
// // // // // //       }));
// // // // // //     }
// // // // // //   }, [filters.departmentId]);

// // // // // //   useEffect(() => {
// // // // // //     if (filters.degreeId && filters.academicYear) {
// // // // // //       fetchSubjects(filters.degreeId, filters.academicYear);
// // // // // //     } else {
// // // // // //       setSubjects([]);
// // // // // //       setFilters((prev) => ({
// // // // // //         ...prev,
// // // // // //         subjectId: "",
// // // // // //       }));
// // // // // //     }
// // // // // //   }, [filters.degreeId, filters.academicYear]);

// // // // // //   const fetchUniversities = async () => {
// // // // // //     try {
// // // // // //       const data = await studentService.getAllUniversities();
// // // // // //       setUniversities(data);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed to fetch universities:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   const fetchDepartments = async (universityId) => {
// // // // // //     try {
// // // // // //       const data = await studentService.getDepartmentsByUniversity(
// // // // // //         universityId
// // // // // //       );
// // // // // //       setDepartments(data);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed to fetch departments:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   const fetchDegrees = async (departmentId) => {
// // // // // //     try {
// // // // // //       const data = await studentService.getDegreesByDepartment(departmentId);
// // // // // //       setDegrees(data);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed to fetch degrees:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   const fetchSubjects = async (degreeId, academicYear) => {
// // // // // //     try {
// // // // // //       const data = await studentService.getSubjectsByDegreeAndYear(
// // // // // //         degreeId,
// // // // // //         academicYear
// // // // // //       );
// // // // // //       setSubjects(data);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed to fetch subjects:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   const fetchKuppis = async () => {
// // // // // //     try {
// // // // // //       setLoading(true);
// // // // // //       const activeFilters = Object.fromEntries(
// // // // // //         Object.entries(filters).filter(([_, value]) => value !== "")
// // // // // //       );

// // // // // //       const data = await studentService.exploreKuppis(activeFilters);
// // // // // //       setKuppis(data);
// // // // // //     } catch (err) {
// // // // // //       setError("Failed to fetch kuppis. Please try again.");
// // // // // //       console.error(err);
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const handleFilterChange = (e) => {
// // // // // //     const { name, value } = e.target;
// // // // // //     setFilters((prev) => ({
// // // // // //       ...prev,
// // // // // //       [name]: value,
// // // // // //     }));
// // // // // //   };

// // // // // //   const applyFilters = () => {
// // // // // //     fetchKuppis();
// // // // // //   };

// // // // // //   const resetFilters = () => {
// // // // // //     setFilters({
// // // // // //       universityId: "",
// // // // // //       departmentId: "",
// // // // // //       degreeId: "",
// // // // // //       academicYear: "",
// // // // // //       subjectId: "",
// // // // // //     });
// // // // // //     setDepartments([]);
// // // // // //     setDegrees([]);
// // // // // //     setSubjects([]);
// // // // // //     fetchKuppis();
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="container mx-auto px-4 py-8">
// // // // // //       <div className="mb-6">
// // // // // //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// // // // // //           ← Back to Dashboard
// // // // // //         </Link>
// // // // // //       </div>

// // // // // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // // // // //         Explore Kuppis from Other Universities
// // // // // //       </h1>

// // // // // //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// // // // // //         <h2 className="text-xl font-bold text-gray-800 mb-4">Filter Kuppis</h2>

// // // // // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
// // // // // //           <div>
// // // // // //             <label className="block text-sm font-medium text-gray-700 mb-1">
// // // // // //               University
// // // // // //             </label>
// // // // // //             <select
// // // // // //               name="universityId"
// // // // // //               value={filters.universityId}
// // // // // //               onChange={handleFilterChange}
// // // // // //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// // // // // //             >
// // // // // //               <option value="">Select University</option>
// // // // // //               {universities.map((university) => (
// // // // // //                 <option key={university.id} value={university.id}>
// // // // // //                   {university.name}
// // // // // //                 </option>
// // // // // //               ))}
// // // // // //             </select>
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label className="block text-sm font-medium text-gray-700 mb-1">
// // // // // //               Department
// // // // // //             </label>
// // // // // //             <select
// // // // // //               name="departmentId"
// // // // // //               value={filters.departmentId}
// // // // // //               onChange={handleFilterChange}
// // // // // //               disabled={!filters.universityId}
// // // // // //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
// // // // // //             >
// // // // // //               <option value="">Select Department</option>
// // // // // //               {departments.map((department) => (
// // // // // //                 <option key={department.id} value={department.id}>
// // // // // //                   {department.name}
// // // // // //                 </option>
// // // // // //               ))}
// // // // // //             </select>
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label className="block text-sm font-medium text-gray-700 mb-1">
// // // // // //               Degree
// // // // // //             </label>
// // // // // //             <select
// // // // // //               name="degreeId"
// // // // // //               value={filters.degreeId}
// // // // // //               onChange={handleFilterChange}
// // // // // //               disabled={!filters.departmentId}
// // // // // //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
// // // // // //             >
// // // // // //               <option value="">Select Degree</option>
// // // // // //               {degrees.map((degree) => (
// // // // // //                 <option key={degree.id} value={degree.id}>
// // // // // //                   {degree.name}
// // // // // //                 </option>
// // // // // //               ))}
// // // // // //             </select>
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label className="block text-sm font-medium text-gray-700 mb-1">
// // // // // //               Academic Year
// // // // // //             </label>
// // // // // //             <input
// // // // // //               type="number"
// // // // // //               name="academicYear"
// // // // // //               value={filters.academicYear}
// // // // // //               onChange={handleFilterChange}
// // // // // //               placeholder="e.g., 2023"
// // // // // //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// // // // // //             />
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label className="block text-sm font-medium text-gray-700 mb-1">
// // // // // //               Subject
// // // // // //             </label>
// // // // // //             <select
// // // // // //               name="subjectId"
// // // // // //               value={filters.subjectId}
// // // // // //               onChange={handleFilterChange}
// // // // // //               disabled={!filters.degreeId || !filters.academicYear}
// // // // // //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
// // // // // //             >
// // // // // //               <option value="">Select Subject</option>
// // // // // //               {subjects.map((subject) => (
// // // // // //                 <option key={subject.id} value={subject.id}>
// // // // // //                   {subject.name}
// // // // // //                 </option>
// // // // // //               ))}
// // // // // //             </select>
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         <div className="flex space-x-4">
// // // // // //           <button
// // // // // //             onClick={applyFilters}
// // // // // //             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
// // // // // //           >
// // // // // //             Apply Filters
// // // // // //           </button>
// // // // // //           <button
// // // // // //             onClick={resetFilters}
// // // // // //             className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
// // // // // //           >
// // // // // //             Reset Filters
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {loading ? (
// // // // // //         <LoadingSpinner />
// // // // // //       ) : error ? (
// // // // // //         <div className="text-red-600 text-center py-10">{error}</div>
// // // // // //       ) : kuppis.length === 0 ? (
// // // // // //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// // // // // //           <p className="text-gray-600 text-lg">
// // // // // //             No kuppis found matching your criteria.
// // // // // //           </p>
// // // // // //         </div>
// // // // // //       ) : (
// // // // // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // // // //           {kuppis.map((kuppi) => (
// // // // // //             <div
// // // // // //               key={kuppi.id}
// // // // // //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// // // // // //             >
// // // // // //               <div className="p-6">
// // // // // //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// // // // // //                   {kuppi.title}
// // // // // //                 </h3>
// // // // // //                 <p className="text-gray-600 mb-1">
// // // // // //                   University: {kuppi.universityName}
// // // // // //                 </p>
// // // // // //                 <p className="text-gray-600 mb-1">
// // // // // //                   Subject: {kuppi.subjectName}
// // // // // //                 </p>
// // // // // //                 <p className="text-gray-600 mb-1">
// // // // // //                   Tutor: {kuppi.tutorFullName}
// // // // // //                 </p>
// // // // // //                 <p className="text-gray-600 mb-1">
// // // // // //                   Academic Year: {kuppi.academicYear}
// // // // // //                 </p>
// // // // // //                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
// // // // // //                   LKR {kuppi.price}
// // // // // //                 </p>
// // // // // //                 <Link
// // // // // //                   to={`/student/kuppi/${kuppi.id}`}
// // // // // //                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
// // // // // //                 >
// // // // // //                   View Details
// // // // // //                 </Link>
// // // // // //               </div>
// // // // // //             </div>
// // // // // //           ))}
// // // // // //         </div>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default ExploreKuppis;

// // // // // // src/pages/ExploreKuppis.jsx
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { useParams, Link } from "react-router-dom";
// // // // // import studentService from "../services/studentService";
// // // // // import LoadingSpinner from "../components/LoadingSpinner";

// // // // // const ExploreKuppis = () => {
// // // // //   const { subjectId } = useParams();
// // // // //   const [kuppis, setKuppis] = useState([]);
// // // // //   const [subject, setSubject] = useState(null);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [error, setError] = useState("");

// // // // //   useEffect(() => {
// // // // //     fetchKuppis();
// // // // //     fetchSubjectDetails();
// // // // //   }, [subjectId]);

// // // // //   const fetchKuppis = async () => {
// // // // //     try {
// // // // //       const data = await studentService.getKuppisBySubject(subjectId);
// // // // //       setKuppis(data);
// // // // //     } catch (err) {
// // // // //       setError("Failed to fetch kuppis. Please try again.");
// // // // //       console.error(err);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const fetchSubjectDetails = async () => {
// // // // //     try {
// // // // //       const data = await studentService.getSubjectById(subjectId);
// // // // //       setSubject(data);
// // // // //     } catch (err) {
// // // // //       console.error("Failed to fetch subject details:", err);
// // // // //     }
// // // // //   };

// // // // //   if (loading) return <LoadingSpinner />;
// // // // //   if (error)
// // // // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // // // //   return (
// // // // //     <div className="container mx-auto px-4 py-8">
// // // // //       <div className="mb-6">
// // // // //         <Link
// // // // //           to={`/student/explore-academic-year/${subject?.degree?.id}/${subject?.academicYear}`}
// // // // //           className="text-blue-600 hover:underline"
// // // // //         >
// // // // //           ← Back to Academic Year
// // // // //         </Link>
// // // // //       </div>

// // // // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // // // //         Kuppis for {subject?.name}
// // // // //       </h1>

// // // // //       {kuppis.length === 0 ? (
// // // // //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// // // // //           <p className="text-gray-600 text-lg">
// // // // //             No kuppis available for this subject.
// // // // //           </p>
// // // // //         </div>
// // // // //       ) : (
// // // // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // // //           {kuppis.map((kuppi) => (
// // // // //             <div
// // // // //               key={kuppi.id}
// // // // //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// // // // //             >
// // // // //               <div className="p-6">
// // // // //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// // // // //                   {kuppi.title}
// // // // //                 </h3>
// // // // //                 <p className="text-gray-600 mb-1">
// // // // //                   University: {kuppi.universityName}
// // // // //                 </p>
// // // // //                 <p className="text-gray-600 mb-1">
// // // // //                   Tutor: {kuppi.tutorFullName}
// // // // //                 </p>
// // // // //                 <p className="text-gray-600 mb-1">
// // // // //                   Academic Year: {kuppi.academicYear}
// // // // //                 </p>
// // // // //                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
// // // // //                   LKR {kuppi.price}
// // // // //                 </p>
// // // // //                 <Link
// // // // //                   to={`/student/kuppi/${kuppi.id}`}
// // // // //                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
// // // // //                 >
// // // // //                   View Details
// // // // //                 </Link>
// // // // //               </div>
// // // // //             </div>
// // // // //           ))}
// // // // //         </div>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default ExploreKuppis;

// // // // // src/pages/ExploreKuppis.jsx
// // // // import React, { useState, useEffect } from "react";
// // // // import { useParams, Link } from "react-router-dom";
// // // // import studentService from "../services/studentService";
// // // // import LoadingSpinner from "../components/LoadingSpinner";

// // // // const ExploreKuppis = () => {
// // // //   const { subjectId } = useParams();
// // // //   const [kuppis, setKuppis] = useState([]);
// // // //   const [subject, setSubject] = useState(null);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState("");

// // // //   useEffect(() => {
// // // //     fetchKuppis();
// // // //     fetchSubjectDetails();
// // // //   }, [subjectId]);

// // // //   const fetchKuppis = async () => {
// // // //     try {
// // // //       const data = await studentService.getKuppisBySubject(subjectId);
// // // //       setKuppis(data);
// // // //     } catch (err) {
// // // //       setError("Failed to fetch kuppis. Please try again.");
// // // //       console.error(err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const fetchSubjectDetails = async () => {
// // // //     try {
// // // //       const data = await studentService.getSubjectById(subjectId);
// // // //       setSubject(data);
// // // //     } catch (err) {
// // // //       console.error("Failed to fetch subject details:", err);
// // // //     }
// // // //   };

// // // //   if (loading) return <LoadingSpinner />;
// // // //   if (error)
// // // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // // //   return (
// // // //     <div className="container mx-auto px-4 py-8">
// // // //       <div className="mb-6">
// // // //         <Link
// // // //           to={`/student/explore-academic-year/${subject?.degree?.id}/${subject?.academicYear}`}
// // // //           className="text-blue-600 hover:underline"
// // // //         >
// // // //           ← Back to Academic Year
// // // //         </Link>
// // // //       </div>

// // // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // // //         Kuppis for {subject?.name}
// // // //       </h1>

// // // //       {kuppis.length === 0 ? (
// // // //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// // // //           <p className="text-gray-600 text-lg">
// // // //             No kuppis available for this subject.
// // // //           </p>
// // // //         </div>
// // // //       ) : (
// // // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //           {kuppis.map((kuppi) => (
// // // //             <div
// // // //               key={kuppi.id}
// // // //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// // // //             >
// // // //               <div className="p-6">
// // // //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// // // //                   {kuppi.title}
// // // //                 </h3>
// // // //                 <p className="text-gray-600 mb-1">
// // // //                   University: {kuppi.universityName}
// // // //                 </p>
// // // //                 <p className="text-gray-600 mb-1">
// // // //                   Tutor: {kuppi.tutorFullName}
// // // //                 </p>
// // // //                 <p className="text-gray-600 mb-1">
// // // //                   Academic Year: {kuppi.academicYear}
// // // //                 </p>
// // // //                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
// // // //                   LKR {kuppi.price}
// // // //                 </p>
// // // //                 <Link
// // // //                   to={`/student/kuppi/${kuppi.id}`}
// // // //                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
// // // //                 >
// // // //                   View Details
// // // //                 </Link>
// // // //               </div>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ExploreKuppis;

// // // // src/pages/ExploreKuppis.jsx
// // // import React, { useState, useEffect } from "react";
// // // import { useParams, Link } from "react-router-dom";
// // // import studentService from "../services/studentService";
// // // import LoadingSpinner from "../components/LoadingSpinner";

// // // const ExploreKuppis = () => {
// // //   const { subjectId } = useParams();
// // //   const [kuppis, setKuppis] = useState([]);
// // //   const [subject, setSubject] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     fetchKuppis();
// // //     fetchSubjectDetails();
// // //   }, [subjectId]);

// // //   const fetchKuppis = async () => {
// // //     try {
// // //       const data = await studentService.getKuppisBySubject(subjectId);
// // //       setKuppis(data);
// // //     } catch (err) {
// // //       setError("Failed to fetch kuppis. Please try again.");
// // //       console.error(err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const fetchSubjectDetails = async () => {
// // //     try {
// // //       const data = await studentService.getSubjectById(subjectId);
// // //       setSubject(data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch subject details:", err);
// // //     }
// // //   };

// // //   if (loading) return <LoadingSpinner />;
// // //   if (error)
// // //     return <div className="text-red-600 text-center py-10">{error}</div>;

// // //   return (
// // //     <div className="container mx-auto px-4 py-8">
// // //       <div className="mb-6">
// // //         <Link
// // //           to={`/student/explore-academic-year/${subject?.degree?.id}/${subject?.academicYear}`}
// // //           className="text-blue-600 hover:underline"
// // //         >
// // //           ← Back to Academic Year
// // //         </Link>
// // //       </div>
// // //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// // //         Kuppis for {subject?.name}
// // //       </h1>
// // //       {kuppis.length === 0 ? (
// // //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// // //           <p className="text-gray-600 text-lg">
// // //             No kuppis available for this subject.
// // //           </p>
// // //         </div>
// // //       ) : (
// // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //           {kuppis.map((kuppi) => (
// // //             <div
// // //               key={kuppi.id}
// // //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// // //             >
// // //               {/* Cover Image */}
// // //               {kuppi.imageUrl ? (
// // //                 <div className="w-full h-48 bg-gray-200">
// // //                   <img
// // //                     src={kuppi.imageUrl}
// // //                     alt={kuppi.title}
// // //                     className="w-full h-full object-cover"
// // //                   />
// // //                 </div>
// // //               ) : (
// // //                 <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
// // //                   <svg
// // //                     className="h-12 w-12"
// // //                     fill="none"
// // //                     viewBox="0 0 24 24"
// // //                     stroke="currentColor"
// // //                   >
// // //                     <path
// // //                       strokeLinecap="round"
// // //                       strokeLinejoin="round"
// // //                       strokeWidth={2}
// // //                       d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
// // //                     />
// // //                   </svg>
// // //                 </div>
// // //               )}

// // //               <div className="p-6">
// // //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// // //                   {kuppi.title}
// // //                 </h3>
// // //                 <p className="text-gray-600 mb-1">
// // //                   University: {kuppi.universityName}
// // //                 </p>
// // //                 <p className="text-gray-600 mb-1">
// // //                   Tutor: {kuppi.tutorFullName}
// // //                 </p>
// // //                 <p className="text-gray-600 mb-1">
// // //                   Academic Year: {kuppi.academicYear}
// // //                 </p>
// // //                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
// // //                   LKR {kuppi.price}
// // //                 </p>
// // //                 <Link
// // //                   to={`/student/kuppi/${kuppi.id}`}
// // //                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
// // //                 >
// // //                   View Details
// // //                 </Link>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default ExploreKuppis;

// // // src/pages/ExploreKuppis.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const ExploreKuppis = () => {
// //   const { subjectId } = useParams();
// //   const [kuppis, setKuppis] = useState([]);
// //   const [subject, setSubject] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchKuppis();
// //     fetchSubjectDetails();
// //   }, [subjectId]);

// //   const fetchKuppis = async () => {
// //     try {
// //       const data = await studentService.getKuppisBySubject(subjectId);
// //       setKuppis(data);
// //     } catch (err) {
// //       setError("Failed to fetch kuppis. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const fetchSubjectDetails = async () => {
// //     try {
// //       const data = await studentService.getSubjectById(subjectId);
// //       setSubject(data);
// //     } catch (err) {
// //       console.error("Failed to fetch subject details:", err);
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="mb-6">
// //         <Link
// //           to={`/student/explore-academic-year/${subject?.degree?.id}/${subject?.academicYear}`}
// //           className="text-blue-600 hover:underline"
// //         >
// //           ← Back to Academic Year
// //         </Link>
// //       </div>
// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         Kuppis for {subject?.name}
// //       </h1>
// //       {kuppis.length === 0 ? (
// //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// //           <p className="text-gray-600 text-lg">
// //             No kuppis available for this subject.
// //           </p>
// //         </div>
// //       ) : (
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {kuppis.map((kuppi) => (
// //             <div
// //               key={kuppi.id}
// //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// //             >
// //               {/* Cover Image */}
// //               {kuppi.imageUrl ? (
// //                 <div className="w-full h-48 bg-gray-200">
// //                   <img
// //                     src={kuppi.imageUrl}
// //                     alt={kuppi.title}
// //                     className="w-full h-full object-cover"
// //                   />
// //                 </div>
// //               ) : (
// //                 <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
// //                   <svg
// //                     className="h-12 w-12"
// //                     fill="none"
// //                     viewBox="0 0 24 24"
// //                     stroke="currentColor"
// //                   >
// //                     <path
// //                       strokeLinecap="round"
// //                       strokeLinejoin="round"
// //                       strokeWidth={2}
// //                       d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
// //                     />
// //                   </svg>
// //                 </div>
// //               )}

// //               <div className="p-6">
// //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// //                   {kuppi.title}
// //                 </h3>
// //                 <p className="text-gray-600 mb-1">
// //                   University: {kuppi.universityName}
// //                 </p>
// //                 <p className="text-gray-600 mb-1">
// //                   Tutor: {kuppi.tutorFullName}
// //                 </p>
// //                 <p className="text-gray-600 mb-1">
// //                   Academic Year: {kuppi.academicYear}
// //                 </p>
// //                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
// //                   LKR {kuppi.price}
// //                 </p>
// //                 <Link
// //                   to={`/student/kuppi/${kuppi.id}`}
// //                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
// //                 >
// //                   View Details
// //                 </Link>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ExploreKuppis;

// // src/pages/ExploreKuppis.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const ExploreKuppis = () => {
//   const { subjectId } = useParams();
//   const [kuppis, setKuppis] = useState([]);
//   const [subject, setSubject] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchKuppis();
//     fetchSubjectDetails();
//   }, [subjectId]);

//   const fetchKuppis = async () => {
//     try {
//       const data = await studentService.getKuppisBySubject(subjectId);
//       setKuppis(data);
//     } catch (err) {
//       setError("Failed to load kuppis.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchSubjectDetails = async () => {
//     try {
//       const data = await studentService.getSubjectById(subjectId);
//       setSubject(data);
//     } catch (err) {
//       console.error("Failed to fetch subject:", err);
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return (
//       <div className="text-red-600 text-center py-10 font-medium">{error}</div>
//     );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
//         <div className="mb-8">
//           <Link
//             to={`/student/explore-academic-year/${subject?.degree?.id}/${subject?.academicYear}`}
//             className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
//           >
//             ← Back to Academic Year
//           </Link>
//         </div>

//         <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 text-center">
//           Kuppis for {subject?.name}
//         </h1>

//         {kuppis.length === 0 ? (
//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl p-12 text-center shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
//             <p className="text-xl text-gray-600 dark:text-gray-400">
//               No kuppis available for this subject yet.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {kuppis.map((kuppi) => (
//               <div
//                 key={kuppi.id}
//                 className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl
//                           hover:shadow-2xl hover:scale-[1.03] transition-all duration-300
//                           border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
//               >
//                 {/* Image */}
//                 <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
//                   {kuppi.imageUrl ? (
//                     <img
//                       src={kuppi.imageUrl}
//                       alt={kuppi.title}
//                       className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
//                     />
//                   ) : (
//                     <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
//                       <svg
//                         className="w-20 h-20"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         stroke="currentColor"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={1.5}
//                           d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
//                         />
//                       </svg>
//                     </div>
//                   )}
//                 </div>

//                 <div className="p-8">
//                   <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-2">
//                     {kuppi.title}
//                   </h3>
//                   <div className="space-y-3 text-gray-600 dark:text-gray-300 mb-6">
//                     <p>
//                       <span className="font-semibold">University:</span>{" "}
//                       {kuppi.universityName}
//                     </p>
//                     <p>
//                       <span className="font-semibold">Tutor:</span>{" "}
//                       {kuppi.tutorFullName}
//                     </p>
//                     <p>
//                       <span className="font-semibold">Academic Year:</span>{" "}
//                       {kuppi.academicYear}
//                     </p>
//                   </div>

//                   <div className="flex items-center justify-between mb-6">
//                     <div className="text-3xl font-bold text-indigo-700 dark:text-indigo-400">
//                       LKR {kuppi.price?.toLocaleString()}
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <span className="text-yellow-500 text-2xl">★</span>
//                       <span className="font-bold text-lg">
//                         {kuppi.averageRating
//                           ? kuppi.averageRating.toFixed(1)
//                           : "New"}
//                       </span>
//                     </div>
//                   </div>

//                   <Link
//                     to={`/student/kuppi/${kuppi.id}`}
//                     className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
//                               text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300"
//                   >
//                     View Details →
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ExploreKuppis;

// src/pages/ExploreKuppis.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const ExploreKuppis = () => {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const [kuppis, setKuppis] = useState([]);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    fetchKuppis();
    fetchSubjectDetails();
  }, [subjectId, retryCount]);

  const fetchKuppis = async () => {
    try {
      setError("");
      const data = await studentService.getKuppisBySubject(subjectId);
      setKuppis(data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? "This subject has no kuppis available."
          : "Failed to load kuppis. Please try again.",
      );
      console.error("Error fetching kuppis:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubjectDetails = async () => {
    try {
      const data = await studentService.getSubjectById(subjectId);
      setSubject(data);
    } catch (err) {
      console.error("Error fetching subject details:", err);
      // Set a default subject object to prevent errors
      setSubject({
        name: "Unknown Subject",
        degree: { id: "" },
        academicYear: "",
      });
    }
  };

  const handleRetry = () => {
    setLoading(true);
    setRetryCount((prev) => prev + 1);
  };

  const handleBackNavigation = () => {
    if (subject?.degree?.id && subject?.academicYear) {
      navigate(
        `/student/explore-academic-year/${subject.degree.id}/${subject.academicYear}`,
      );
    } else {
      navigate("/student/dashboard");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl p-12 text-center shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Oops! Something went wrong
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">{error}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRetry}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={handleBackNavigation}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-xl transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-teal-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-teal-950/30 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link
                to="/student/dashboard"
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
              >
                Dashboard
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <button
                onClick={handleBackNavigation}
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
              >
                Academic Year
              </button>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 dark:text-white font-medium">
              {subject?.name || "Subject"}
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Kuppis for {subject?.name || "Subject"}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {kuppis.length} {kuppis.length === 1 ? "kuppi" : "kuppis"} available
          </p>
        </header>

        {/* Kuppis Grid */}
        {kuppis.length === 0 ? (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl p-12 text-center shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              No Kuppis Available
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              There are no kuppis available for this subject yet.
            </p>
            <button
              onClick={handleBackNavigation}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors"
            >
              Browse Other Subjects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {kuppis.map((kuppi) => (
              <article
                key={kuppi.id}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl 
                          hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 
                          border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
                aria-label={`Kuppi: ${kuppi.title}`}
              >
                {/* Image */}
                <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                  {kuppi.imageUrl ? (
                    <img
                      src={kuppi.imageUrl}
                      alt={`${kuppi.title} cover`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                      <svg
                        className="w-20 h-20"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-2">
                    {kuppi.title}
                  </h3>
                  <div className="space-y-3 text-gray-600 dark:text-gray-300 mb-6">
                    <p>
                      <span className="font-semibold">University:</span>{" "}
                      {kuppi.universityName}
                    </p>
                    <p>
                      <span className="font-semibold">Tutor:</span>{" "}
                      {kuppi.tutorFullName}
                    </p>
                    <p>
                      <span className="font-semibold">Academic Year:</span>{" "}
                      {kuppi.academicYear}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div className="text-3xl font-bold text-indigo-700 dark:text-indigo-400">
                      LKR {kuppi.price?.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-yellow-500 text-2xl"
                        aria-hidden="true"
                      >
                        ★
                      </span>
                      <span className="font-bold text-lg">
                        {kuppi.averageRating
                          ? kuppi.averageRating.toFixed(1)
                          : "New"}
                      </span>
                    </div>
                  </div>

                  <Link
                    to={`/student/kuppi/${kuppi.id}`}
                    className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                              text-white text-center py-4 rounded-2xl font-bold shadow-md transition-all duration-300 
                              focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    aria-label={`View details for ${kuppi.title}`}
                  >
                    View Details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Back to Top Button */}
        {kuppis.length > 6 && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg transition-colors"
            aria-label="Back to top"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default ExploreKuppis;
