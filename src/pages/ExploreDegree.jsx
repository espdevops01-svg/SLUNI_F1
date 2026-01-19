// // src/pages/ExploreDegree.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const ExploreDegree = () => {
//   const { degreeId } = useParams();
//   const [degree, setDegree] = useState(null);
//   const [academicYears, setAcademicYears] = useState([1, 2, 3, 4, 5]); // Default academic years
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchDegreeDetails();
//   }, [degreeId]);

//   const fetchDegreeDetails = async () => {
//     try {
//       const data = await studentService.getDegreeById(degreeId);
//       setDegree(data);
//     } catch (err) {
//       setError("Failed to fetch degree details. Please try again.");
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
//           to={`/student/explore-department/${degree?.department?.id}`}
//           className="text-blue-600 hover:underline"
//         >
//           ← Back to Department
//         </Link>
//       </div>

//       <h1 className="text-3xl font-bold text-gray-800 mb-6">
//         Explore {degree?.name}
//       </h1>

//       <div className="bg-white shadow-lg rounded-xl p-6">
//         <h2 className="text-xl font-bold text-gray-800 mb-4">
//           Select Academic Year
//         </h2>

//         <div className="grid grid-cols-5 gap-4 mb-6">
//           {academicYears.map((year) => (
//             <Link
//               key={year}
//               to={`/student/explore-academic-year/${degreeId}/${year}`}
//               className="bg-blue-600 text-white text-center py-4 px-4 rounded-lg hover:bg-blue-700 font-bold text-lg"
//             >
//               {year}
//               {getOrdinalSuffix(year)} Year
//             </Link>
//           ))}
//         </div>
//       </div>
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

// export default ExploreDegree;

// src/pages/ExploreDegree.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const ExploreDegree = () => {
  const { degreeId } = useParams();
  const [degree, setDegree] = useState(null);
  const [academicYears, setAcademicYears] = useState([1, 2, 3, 4, 5]); // Default academic years
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDegreeDetails();
  }, [degreeId]);

  const fetchDegreeDetails = async () => {
    try {
      const data = await studentService.getDegreeById(degreeId);
      setDegree(data);
    } catch (err) {
      setError("Failed to fetch degree details. Please try again.");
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
          to={`/student/explore-department/${degree?.department?.id}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to Department
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Explore {degree?.name}
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Select Academic Year
        </h2>
        <div className="grid grid-cols-5 gap-4 mb-6">
          {academicYears.map((year) => (
            <Link
              key={year}
              to={`/student/explore-academic-year/${degreeId}/${year}`}
              className="bg-blue-600 text-white text-center py-4 px-4 rounded-lg hover:bg-blue-700 font-bold text-lg"
            >
              {year}
              {getOrdinalSuffix(year)} Year
            </Link>
          ))}
        </div>
      </div>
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

export default ExploreDegree;
