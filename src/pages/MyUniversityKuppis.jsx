// // // src/pages/MyUniversityKuppis.jsx
// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import studentService from "../services/studentService";
// // import LoadingSpinner from "../components/LoadingSpinner";

// // const MyUniversityKuppis = () => {
// //   const [kuppis, setKuppis] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchMyUniversityKuppis();
// //   }, []);

// //   const fetchMyUniversityKuppis = async () => {
// //     try {
// //       const data = await studentService.getMyUniversityKuppis();
// //       setKuppis(data);
// //     } catch (err) {
// //       setError("Failed to fetch kuppis. Please try again.");
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) return <LoadingSpinner />;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="mb-6">
// //         <Link to="/student/dashboard" className="text-blue-600 hover:underline">
// //           ← Back to Dashboard
// //         </Link>
// //       </div>

// //       <h1 className="text-3xl font-bold text-gray-800 mb-6">
// //         Your University Kuppis
// //       </h1>

// //       {kuppis.length === 0 ? (
// //         <div className="bg-white shadow-lg rounded-xl p-8 text-center">
// //           <p className="text-gray-600 text-lg">
// //             No kuppis available from your university for your academic year.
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

// // export default MyUniversityKuppis;

// // src/pages/MyUniversityKuppis.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import studentService from "../services/studentService";
// import LoadingSpinner from "../components/LoadingSpinner";

// const MyUniversityKuppis = () => {
//   const { subjectId } = useParams();
//   const [kuppis, setKuppis] = useState([]);
//   const [subject, setSubject] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchMyUniversityKuppis();
//   }, [subjectId]);

//   const fetchMyUniversityKuppis = async () => {
//     try {
//       const data = await studentService.getMyUniversityKuppis(subjectId);
//       setKuppis(data);

//       // Get subject details
//       const subjectData = await studentService.getSubjectById(subjectId);
//       setSubject(subjectData);
//     } catch (err) {
//       setError("Failed to fetch kuppis. Please try again.");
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
//           to="/student/my-university-subjects"
//           className="text-blue-600 hover:underline"
//         >
//           ← Back to Subjects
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

// export default MyUniversityKuppis;

// src/pages/MyUniversityKuppis.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import studentService from "../services/studentService";
import LoadingSpinner from "../components/LoadingSpinner";

const MyUniversityKuppis = () => {
  const { subjectId } = useParams();
  const [kuppis, setKuppis] = useState([]);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMyUniversityKuppis();
  }, [subjectId]);

  const fetchMyUniversityKuppis = async () => {
    try {
      const data = await studentService.getMyUniversityKuppis(subjectId);
      setKuppis(data);

      // Get subject details
      const subjectData = await studentService.getSubjectById(subjectId);
      setSubject(subjectData);
    } catch (err) {
      setError("Failed to fetch kuppis. Please try again.");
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
          to="/student/my-university-subjects"
          className="text-blue-600 hover:underline"
        >
          ← Back to Subjects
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

export default MyUniversityKuppis;
