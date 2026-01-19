// // src/pages/ExploreAcademicYear.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const ExploreAcademicYear = () => {
//   const { degreeId, academicYear } = useParams();
//   const [degree, setDegree] = useState(null);
//   const [subjects, setSubjects] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchDegreeDetails();
//     fetchSubjects();
//   }, [degreeId, academicYear]);

//   const fetchDegreeDetails = async () => {
//     try {
//       const data = await studentService.getDegreeById(degreeId);
//       setDegree(data);
//     } catch (err) {
//       console.error("Failed to fetch degree details:", err);
//     }
//   };

//   const fetchSubjects = async () => {
//     try {
//       const data = await studentService.getSubjectsByDegreeAndYear(
//         degreeId,
//         academicYear
//       );
//       setSubjects(data);
//     } catch (err) {
//       setError("Failed to fetch subjects. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <LoadingSpinner />;
//   if (error)
//     return <div className="text-red-600 text-center py-10">{error}</div>;

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="mb-6">
//         <Link
//           to={`/student/explore-degree/${degreeId}`}
//           className="text-blue-600 hover:underline"
//         >
//           ← Back to Degree
//         </Link>
//       </div>

//       <h1 className="text-3xl font-bold text-gray-800 mb-6">
//         {academicYear}
//         {getOrdinalSuffix(academicYear)} Year Subjects
//       </h1>

//       {subjects.length === 0 ? (
//         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
//           <p className="text-gray-600 text-lg">
//             No subjects available for this academic year.
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {subjects.map((subject) => (
//             <div
//               key={subject.id}
//               className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
//             >
//               <div className="p-6">
//                 <h3 className="font-bold text-xl text-gray-800 mb-2">
//                   {subject.name}
//                 </h3>
//                 <p className="text-gray-600 mb-1">
//                   Code: {subject.subjectCode}
//                 </p>
//                 <p className="text-gray-600 mb-4">{subject.description}</p>
//                 <Link
//                   to={`/student/explore-kuppis/${subject.id}`}
//                   className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
//                 >
//                   View Kuppis
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// // Helper function to get ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
// const getOrdinalSuffix = (num) => {
//   const j = num % 10;
//   const k = num % 100;
//   if (j === 1 && k !== 11) {
//     return "st";
//   }
//   if (j === 2 && k !== 12) {
//     return "nd";
//   }
//   if (j === 3 && k !== 13) {
//     return "rd";
//   }
//   return "th";
// };

// export default ExploreAcademicYear;

// src/pages/ExploreAcademicYear.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const ExploreAcademicYear = () => {
  const { degreeId, academicYear } = useParams();
  const [degree, setDegree] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDegreeDetails();
    fetchSubjects();
  }, [degreeId, academicYear]);

  const fetchDegreeDetails = async () => {
    try {
      const data = await studentService.getDegreeById(degreeId);
      setDegree(data);
    } catch (err) {
      console.error("Failed to fetch degree details:", err);
    }
  };

  const fetchSubjects = async () => {
    try {
      const data = await studentService.getSubjectsByDegreeAndYear(
        degreeId,
        academicYear
      );
      setSubjects(data);
    } catch (err) {
      setError("Failed to fetch subjects. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return <div className="text-red-600 text-center py-10">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          to={`/student/explore-degree/${degreeId}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to Degree
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        {academicYear}
        {getOrdinalSuffix(academicYear)} Year Subjects
      </h1>

      {subjects.length === 0 ? (
        <div className="bg-white shadow-lg rounded-xl p-8 text-center">
          <p className="text-gray-600 text-lg">
            No subjects available for this academic year.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-2">
                  {subject.name}
                </h3>
                <p className="text-gray-600 mb-1">
                  Code: {subject.subjectCode}
                </p>
                <p className="text-gray-600 mb-4">{subject.description}</p>
                <Link
                  to={`/student/explore-kuppis/${subject.id}`}
                  className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
                >
                  View Kuppis
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Helper function to get ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
const getOrdinalSuffix = (num) => {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) {
    return "st";
  }
  if (j === 2 && k !== 12) {
    return "nd";
  }
  if (j === 3 && k !== 13) {
    return "rd";
  }
  return "th";
};

export default ExploreAcademicYear;
