// // src/pages/StudentDashboard.jsx
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const StudentDashboard = () => {
//   const { user } = useAuth();
//   const [dashboardData, setDashboardData] = useState(null);
//   const [myUniversityKuppis, setMyUniversityKuppis] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       const data = await studentService.getStudentDashboard();
//       setDashboardData(data);

//       // Fetch kuppis from student's university
//       const kuppis = await studentService.getMyUniversityKuppis();
//       setMyUniversityKuppis(kuppis);
//     } catch (err) {
//       setError("Failed to fetch dashboard data. Please try again.");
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
//       <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-4">
//           Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
//         </h1>
//         <p className="text-lg text-gray-700">
//           This is your registered university:{" "}
//           <span className="font-semibold">
//             {dashboardData?.university?.name}
//           </span>
//         </p>
//         <p className="text-gray-700">
//           Purchase more kuppis from your university related courses.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//         <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
//           <h2 className="text-xl font-bold text-blue-800 mb-4">
//             Your University Kuppis
//           </h2>
//           <p className="text-blue-700 mb-4">
//             Browse kuppis from your university for your academic year
//           </p>
//           <Link
//             to="/student/my-university-kuppis"
//             className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
//           >
//             Browse Your University Kuppis
//           </Link>
//         </div>

//         <div className="bg-green-50 border border-green-200 rounded-xl p-6">
//           <h2 className="text-xl font-bold text-green-800 mb-4">
//             Explore Other Universities
//           </h2>
//           <p className="text-green-700 mb-4">
//             Discover kuppis from other universities
//           </p>
//           <Link
//             to="/student/explore-kuppis"
//             className="inline-block bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
//           >
//             Explore Other Universities
//           </Link>
//         </div>
//       </div>

//       <div className="bg-white shadow-lg rounded-xl p-6">
//         <h2 className="text-xl font-bold text-gray-800 mb-4">
//           Featured Kuppis from Your University
//         </h2>

//         {myUniversityKuppis.length === 0 ? (
//           <p className="text-gray-600">
//             No kuppis available from your university for your academic year.
//           </p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {myUniversityKuppis.slice(0, 6).map((kuppi) => (
//               <div
//                 key={kuppi.id}
//                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
//               >
//                 <h3 className="font-semibold text-gray-800 mb-2">
//                   {kuppi.title}
//                 </h3>
//                 <p className="text-sm text-gray-600 mb-2">
//                   {kuppi.subjectName}
//                 </p>
//                 <p className="text-sm text-gray-600 mb-2">
//                   By: {kuppi.tutorFullName}
//                 </p>
//                 <p className="text-lg font-bold text-blue-600 mb-3">
//                   LKR {kuppi.price}
//                 </p>
//                 <Link
//                   to={`/student/kuppi/${kuppi.id}`}
//                   className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
//                 >
//                   View Details
//                 </Link>
//               </div>
//             ))}
//           </div>
//         )}

//         {myUniversityKuppis.length > 0 && (
//           <div className="mt-6 text-center">
//             <Link
//               to="/student/my-university-kuppis"
//               className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
//             >
//               View All Your University Kuppis
//             </Link>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StudentDashboard;

// src/pages/StudentDashboard.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const StudentDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
    fetchUniversities();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await studentService.getStudentDashboard();
      setDashboardData(data);
    } catch (err) {
      setError("Failed to fetch dashboard data. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUniversities = async () => {
    try {
      const data = await studentService.getAllUniversities();
      setUniversities(data);
    } catch (err) {
      console.error("Failed to fetch universities:", err);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error)
    return <div className="text-red-600 text-center py-10">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to SLuni.lk, {dashboardData?.studentName || "Student"}!
        </h1>
        <p className="text-lg text-gray-700">
          This is your registered university:{" "}
          <span className="font-semibold">
            {dashboardData?.university?.name}
          </span>
        </p>
        <p className="text-gray-700">
          Purchase more kuppis from your university related courses.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-blue-800 mb-4">
          Your University Kuppis
        </h2>
        <p className="text-blue-700 mb-4">
          Browse kuppis from your university for your academic year
        </p>
        <Link
          to="/student/my-university-subjects"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Browse Your University Kuppis
        </Link>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Explore Other Universities
        </h2>

        {universities.length === 0 ? (
          <p className="text-gray-600">No universities available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {universities.map((university) => (
              <div
                key={university.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-gray-800 mb-2">
                  {university.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {university.location}
                </p>
                <Link
                  to={`/student/explore-university/${university.id}`}
                  className="block w-full bg-green-600 text-white text-center py-2 rounded hover:bg-green-700"
                >
                  Explore
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
