// // // src/pages/ExploreKuppis.jsx
// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const ExploreKuppis = () => {
// //   const [kuppis, setKuppis] = useState([]);
// //   const [universities, setUniversities] = useState([]);
// //   const [departments, setDepartments] = useState([]);
// //   const [degrees, setDegrees] = useState([]);
// //   const [subjects, setSubjects] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   const [filters, setFilters] = useState({
// //     universityId: "",
// //     departmentId: "",
// //     degreeId: "",
// //     academicYear: "",
// //     subjectId: "",
// //   });

// //   useEffect(() => {
// //     fetchUniversities();
// //     fetchKuppis();
// //   }, []);

// //   useEffect(() => {
// //     if (filters.universityId) {
// //       fetchDepartments(filters.universityId);
// //     } else {
// //       setDepartments([]);
// //       setDegrees([]);
// //       setSubjects([]);
// //       setFilters((prev) => ({
// //         ...prev,
// //         departmentId: "",
// //         degreeId: "",
// //         subjectId: "",
// //       }));
// //     }
// //   }, [filters.universityId]);

// //   useEffect(() => {
// //     if (filters.departmentId) {
// //       fetchDegrees(filters.departmentId);
// //     } else {
// //       setDegrees([]);
// //       setSubjects([]);
// //       setFilters((prev) => ({
// //         ...prev,
// //         degreeId: "",
// //         subjectId: "",
// //       }));
// //     }
// //   }, [filters.departmentId]);

// //   useEffect(() => {
// //     if (filters.degreeId && filters.academicYear) {
// //       fetchSubjects(filters.degreeId, filters.academicYear);
// //     } else {
// //       setSubjects([]);
// //       setFilters((prev) => ({
// //         ...prev,
// //         subjectId: "",
// //       }));
// //     }
// //   }, [filters.degreeId, filters.academicYear]);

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
// //       const data = await studentService.getDepartmentsByUniversity(
// //         universityId
// //       );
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

// //   const fetchSubjects = async (degreeId, academicYear) => {
// //     try {
// //       const data = await studentService.getSubjectsByDegreeAndYear(
// //         degreeId,
// //         academicYear
// //       );
// //       setSubjects(data);
// //     } catch (err) {
// //       console.error("Failed to fetch subjects:", err);
// //     }
// //   };

// //   const fetchKuppis = async () => {
// //     try {
// //       setLoading(true);
// //       const activeFilters = Object.fromEntries(
// //         Object.entries(filters).filter(([_, value]) => value !== "")
// //       );

// //       const data = await studentService.exploreKuppis(activeFilters);
// //       setKuppis(data);
// //     } catch (err) {
// //       setError("Failed to fetch kuppis. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleFilterChange = (e) => {
// //     const { name, value } = e.target;
// //     setFilters((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));
// //   };

// //   const applyFilters = () => {
// //     fetchKuppis();
// //   };

// //   const resetFilters = () => {
// //     setFilters({
// //       universityId: "",
// //       departmentId: "",
// //       degreeId: "",
// //       academicYear: "",
// //       subjectId: "",
// //     });
// //     setDepartments([]);
// //     setDegrees([]);
// //     setSubjects([]);
// //     fetchKuppis();
// //   };

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="mb-6">
// //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// //           ← Back to Dashboard
// //         </Link>
// //       </div>

// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         Explore Kuppis from Other Universities
// //       </h1>

// //       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
// //         <h2 className="text-xl font-bold text-gray-800 mb-4">Filter Kuppis</h2>

// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">
// //               University
// //             </label>
// //             <select
// //               name="universityId"
// //               value={filters.universityId}
// //               onChange={handleFilterChange}
// //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //             >
// //               <option value="">Select University</option>
// //               {universities.map((university) => (
// //                 <option key={university.id} value={university.id}>
// //                   {university.name}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">
// //               Department
// //             </label>
// //             <select
// //               name="departmentId"
// //               value={filters.departmentId}
// //               onChange={handleFilterChange}
// //               disabled={!filters.universityId}
// //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
// //             >
// //               <option value="">Select Department</option>
// //               {departments.map((department) => (
// //                 <option key={department.id} value={department.id}>
// //                   {department.name}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">
// //               Degree
// //             </label>
// //             <select
// //               name="degreeId"
// //               value={filters.degreeId}
// //               onChange={handleFilterChange}
// //               disabled={!filters.departmentId}
// //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
// //             >
// //               <option value="">Select Degree</option>
// //               {degrees.map((degree) => (
// //                 <option key={degree.id} value={degree.id}>
// //                   {degree.name}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">
// //               Academic Year
// //             </label>
// //             <input
// //               type="number"
// //               name="academicYear"
// //               value={filters.academicYear}
// //               onChange={handleFilterChange}
// //               placeholder="e.g., 2023"
// //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //             />
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">
// //               Subject
// //             </label>
// //             <select
// //               name="subjectId"
// //               value={filters.subjectId}
// //               onChange={handleFilterChange}
// //               disabled={!filters.degreeId || !filters.academicYear}
// //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
// //             >
// //               <option value="">Select Subject</option>
// //               {subjects.map((subject) => (
// //                 <option key={subject.id} value={subject.id}>
// //                   {subject.name}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>
// //         </div>

// //         <div className="flex space-x-4">
// //           <button
// //             onClick={applyFilters}
// //             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
// //           >
// //             Apply Filters
// //           </button>
// //           <button
// //             onClick={resetFilters}
// //             className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
// //           >
// //             Reset Filters
// //           </button>
// //         </div>
// //       </div>

// //       {loading ? (
// //         <LoadingSpinner />
// //       ) : error ? (
// //         <div className="text-red-600 text-center py-10">{error}</div>
// //       ) : kuppis.length === 0 ? (
// //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// //           <p className="text-gray-600 text-lg">
// //             No kuppis found matching your criteria.
// //           </p>
// //         </div>
// //       ) : (
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {kuppis.map((kuppi) => (
// //             <div
// //               key={kuppi.id}
// //               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
// //             >
// //               <div className="p-6">
// //                 <h3 className="font-bold text-xl text-gray-800 mb-2">
// //                   {kuppi.title}
// //                 </h3>
// //                 <p className="text-gray-600 mb-1">
// //                   University: {kuppi.universityName}
// //                 </p>
// //                 <p className="text-gray-600 mb-1">
// //                   Subject: {kuppi.subjectName}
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
//       setError("Failed to fetch kuppis. Please try again.");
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
//       console.error("Failed to fetch subject details:", err);
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return <div className="text-red-600 text-center py-10">{error}</div>;

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="mb-6">
//         <Link
//           to={`/student/explore-academic-year/${subject?.degree?.id}/${subject?.academicYear}`}
//           className="text-blue-600 hover:underline"
//         >
//           ← Back to Academic Year
//         </Link>
//       </div>

//       <h1 className="text-3xl font-bold text-gray-800 mb-6">
//         Kuppis for {subject?.name}
//       </h1>

//       {kuppis.length === 0 ? (
//         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
//           <p className="text-gray-600 text-lg">
//             No kuppis available for this subject.
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {kuppis.map((kuppi) => (
//             <div
//               key={kuppi.id}
//               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
//             >
//               <div className="p-6">
//                 <h3 className="font-bold text-xl text-gray-800 mb-2">
//                   {kuppi.title}
//                 </h3>
//                 <p className="text-gray-600 mb-1">
//                   University: {kuppi.universityName}
//                 </p>
//                 <p className="text-gray-600 mb-1">
//                   Tutor: {kuppi.tutorFullName}
//                 </p>
//                 <p className="text-gray-600 mb-1">
//                   Academic Year: {kuppi.academicYear}
//                 </p>
//                 <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
//                   LKR {kuppi.price}
//                 </p>
//                 <Link
//                   to={`/student/kuppi/${kuppi.id}`}
//                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
//                 >
//                   View Details
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ExploreKuppis;

// src/pages/ExploreKuppis.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const ExploreKuppis = () => {
  const { subjectId } = useParams();
  const [kuppis, setKuppis] = useState([]);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchKuppis();
    fetchSubjectDetails();
  }, [subjectId]);

  const fetchKuppis = async () => {
    try {
      const data = await studentService.getKuppisBySubject(subjectId);
      setKuppis(data);
    } catch (err) {
      setError("Failed to fetch kuppis. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubjectDetails = async () => {
    try {
      const data = await studentService.getSubjectById(subjectId);
      setSubject(data);
    } catch (err) {
      console.error("Failed to fetch subject details:", err);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return <div className="text-red-600 text-center py-10">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          to={`/student/explore-academic-year/${subject?.degree?.id}/${subject?.academicYear}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to Academic Year
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Kuppis for {subject?.name}
      </h1>

      {kuppis.length === 0 ? (
        <div className="bg-white shadow-lg rounded-xl p-8 text-center">
          <p className="text-gray-600 text-lg">
            No kuppis available for this subject.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kuppis.map((kuppi) => (
            <div
              key={kuppi.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-2">
                  {kuppi.title}
                </h3>
                <p className="text-gray-600 mb-1">
                  University: {kuppi.universityName}
                </p>
                <p className="text-gray-600 mb-1">
                  Tutor: {kuppi.tutorFullName}
                </p>
                <p className="text-gray-600 mb-1">
                  Academic Year: {kuppi.academicYear}
                </p>
                <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
                  LKR {kuppi.price}
                </p>
                <Link
                  to={`/student/kuppi/${kuppi.id}`}
                  className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExploreKuppis;
