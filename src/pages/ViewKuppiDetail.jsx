// // // src/pages/ViewKuppiDetail.jsx
// // import React, { useState, useEffect } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import tutorService from "../services/tutorService";

// // const ViewKuppiDetail = () => {
// //   const { id } = useParams();
// //   const navigate = useNavigate();
// //   const [kuppi, setKuppi] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     const fetchKuppi = async () => {
// //       try {
// //         const data = await tutorService.getKuppiById(id);
// //         setKuppi(data);
// //       } catch (err) {
// //         setError("Failed to load Kuppi details");
// //         console.error(err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchKuppi();
// //   }, [id]);

// //   if (loading)
// //     return <div className="text-center py-10">Loading Kuppi details...</div>;
// //   if (error)
// //     return <div className="text-red-600 text-center py-10">{error}</div>;
// //   if (!kuppi) return <div className="text-center py-10">Kuppi not found</div>;

// //   return (
// //     <div className="container mx-auto px-4 py-8">
// //       <div className="flex justify-between items-center mb-6">
// //         <h1 className="text-3xl font-bold text-gray-800">{kuppi.title}</h1>
// //         <button
// //           onClick={() => navigate("/tutor/dashboard")}
// //           className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
// //         >
// //           Back to Dashboard
// //         </button>
// //       </div>

// //       <div className="bg-white shadow rounded-lg p-6">
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //           <div>
// //             <h3 className="text-lg font-semibold mb-2">Description</h3>
// //             <p className="text-gray-700">
// //               {kuppi.description || "No description"}
// //             </p>
// //           </div>

// //           <div>
// //             <h3 className="text-lg font-semibold mb-2">Price</h3>
// //             <p className="text-2xl font-bold text-green-600">
// //               LKR {kuppi.price}
// //             </p>
// //           </div>

// //           <div>
// //             <h3 className="text-lg font-semibold mb-2">Subject</h3>
// //             <p>{kuppi.subject?.name || "—"}</p>
// //           </div>

// //           <div>
// //             <h3 className="text-lg font-semibold mb-2">Status</h3>
// //             <span
// //               className={`px-3 py-1 rounded-full text-sm ${
// //                 kuppi.status === "APPROVED"
// //                   ? "bg-green-100 text-green-800"
// //                   : kuppi.status === "PENDING"
// //                   ? "bg-yellow-100 text-yellow-800"
// //                   : "bg-red-100 text-red-800"
// //               }`}
// //             >
// //               {kuppi.status}
// //             </span>
// //           </div>
// //         </div>

// //         {/* Contents */}
// //         <div className="mt-8">
// //           <h2 className="text-2xl font-bold mb-4">Contents</h2>
// //           {kuppi.contents?.length > 0 ? (
// //             <div className="space-y-6">
// //               {kuppi.contents.map((content) => (
// //                 <div key={content.id} className="border rounded-lg p-4">
// //                   <h3 className="font-semibold text-lg mb-2">
// //                     {content.title}
// //                   </h3>

// //                   {content.type === "VIDEO" && (
// //                     <div>
// //                       <p className="text-gray-600 mb-2">YouTube Video</p>
// //                       {content.url && (
// //                         <div className="aspect-video">
// //                           <iframe
// //                             width="100%"
// //                             height="100%"
// //                             src={content.url.replace("watch?v=", "embed/")}
// //                             title={content.title}
// //                             frameBorder="0"
// //                             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// //                             allowFullScreen
// //                           ></iframe>
// //                         </div>
// //                       )}
// //                     </div>
// //                   )}

// //                   {content.type === "DOCUMENT" && (
// //                     <div>
// //                       <p className="text-gray-600 whitespace-pre-wrap">
// //                         {content.textDescription || "No content"}
// //                       </p>
// //                     </div>
// //                   )}
// //                 </div>
// //               ))}
// //             </div>
// //           ) : (
// //             <p className="text-gray-500">No contents added yet.</p>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ViewKuppiDetail;

// // src/pages/ViewKuppiDetail.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../utils/AuthContext";
// import tutorService from "../services/tutorService";

// const ViewKuppiDetail = () => {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const [kuppi, setKuppi] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchKuppi();
//   }, [id]);

//   const fetchKuppi = async () => {
//     try {
//       //   const data = await tutorService.getKuppiViewById(id);
//       const data = await tutorService.getKuppiById(id);
//       setKuppi(data);
//     } catch (err) {
//       setError("Failed to fetch Kuppi details. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>;
//   }

//   if (!kuppi) {
//     return <div className="text-gray-500">Kuppi not found</div>;
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="mb-6">
//         <button
//           onClick={() => navigate(-1)}
//           className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
//         >
//           Back
//         </button>
//       </div>

//       <div className="bg-white shadow-md rounded-lg p-6">
//         <h1 className="text-3xl font-bold text-gray-800 mb-6">{kuppi.title}</h1>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//           <div>
//             <h3 className="text-lg font-semibold text-gray-700 mb-2">
//               Basic Information
//             </h3>
//             <div className="bg-gray-50 p-4 rounded-md">
//               <p className="mb-2">
//                 <span className="font-medium">Status:</span>{" "}
//                 <span
//                   className={`px-2 py-1 rounded text-xs ${
//                     kuppi.status === "APPROVED"
//                       ? "bg-green-200 text-green-800"
//                       : kuppi.status === "PENDING"
//                       ? "bg-yellow-200 text-yellow-800"
//                       : "bg-red-200 text-red-800"
//                   }`}
//                 >
//                   {kuppi.status}
//                 </span>
//               </p>
//               <p className="mb-2">
//                 <span className="font-medium">Price:</span> LKR {kuppi.price}
//               </p>
//               <p className="mb-2">
//                 <span className="font-medium">Academic Year:</span>{" "}
//                 {kuppi.academicYear}
//               </p>
//               <p className="mb-2">
//                 <span className="font-medium">Tutor:</span>{" "}
//                 {kuppi.tutorFullName}
//               </p>
//             </div>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold text-gray-700 mb-2">
//               Academic Information
//             </h3>
//             <div className="bg-gray-50 p-4 rounded-md">
//               <p className="mb-2">
//                 <span className="font-medium">University:</span>{" "}
//                 {kuppi.universityName}
//               </p>
//               <p className="mb-2">
//                 <span className="font-medium">Department:</span>{" "}
//                 {kuppi.departmentName}
//               </p>
//               <p className="mb-2">
//                 <span className="font-medium">Degree:</span> {kuppi.degreeName}
//               </p>
//               <p className="mb-2">
//                 <span className="font-medium">Subject:</span>{" "}
//                 {kuppi.subjectName}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="mb-6">
//           <h3 className="text-lg font-semibold text-gray-700 mb-2">
//             Description
//           </h3>
//           <div className="bg-gray-50 p-4 rounded-md">
//             <p>{kuppi.description}</p>
//           </div>
//         </div>

//         <div className="mb-6">
//           <h3 className="text-lg font-semibold text-gray-700 mb-4">Content</h3>
//           <div className="space-y-4">
//             {kuppi.contents && kuppi.contents.length > 0 ? (
//               kuppi.contents.map((content, index) => (
//                 <div
//                   key={content.id || index}
//                   className="border rounded-lg p-4"
//                 >
//                   <h4 className="text-md font-medium text-gray-800 mb-2">
//                     {content.title}
//                   </h4>
//                   <p className="text-sm text-gray-600 mb-2">
//                     Type: {content.type}
//                   </p>
//                   {content.type === "VIDEO" && content.url && (
//                     <div className="mb-2">
//                       <div className="aspect-video">
//                         <iframe
//                           width="100%"
//                           height="100%"
//                           src={content.url.replace("watch?v=", "embed/")}
//                           title={content.title}
//                           frameBorder="0"
//                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                           allowFullScreen
//                         ></iframe>
//                       </div>
//                       <a
//                         href={content.url}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="text-blue-500 hover:underline"
//                       >
//                         View on YouTube
//                       </a>
//                     </div>
//                   )}
//                   {content.type === "DOCUMENT" && content.textDescription && (
//                     <div className="bg-gray-50 p-3 rounded">
//                       <p>{content.textDescription}</p>
//                     </div>
//                   )}
//                 </div>
//               ))
//             ) : (
//               <p className="text-gray-500">
//                 No content available for this Kuppi.
//               </p>
//             )}
//           </div>
//         </div>

//         {user?.role === "TUTOR" && (
//           <div className="flex justify-end">
//             <Link
//               to={`/tutor/kuppis/${id}/edit`}
//               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//             >
//               Edit Kuppi
//             </Link>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ViewKuppiDetail;

// src/pages/ViewKuppiDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import tutorService from "../services/tutorService";

const ViewKuppiDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [kuppi, setKuppi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchKuppi = async () => {
      try {
        const data = await tutorService.getKuppiById(id);
        console.log("Fetched Kuppi data:", data); // ← helpful for debugging
        setKuppi(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch Kuppi details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchKuppi();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-600 font-medium">{error}</div>
    );
  }

  if (!kuppi) {
    return (
      <div className="text-center py-10 text-gray-500">Kuppi not found</div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
      {/* Back button */}
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md shadow-sm transition-colors"
        >
          ← Back
        </button>
      </div>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-6 border-b border-gray-200">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {kuppi.title}
          </h1>
        </div>

        {/* Main info grid */}
        <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Basic Information
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
              <p>
                <span className="font-medium">Status:</span>{" "}
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    kuppi.status === "APPROVED"
                      ? "bg-green-100 text-green-800"
                      : kuppi.status === "PENDING"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {kuppi.status || "UNKNOWN"}
                </span>
              </p>
              <p>
                <span className="font-medium">Price:</span>{" "}
                <span className="font-bold text-green-700">
                  LKR {kuppi.price?.toLocaleString() || "—"}
                </span>
              </p>
              <p>
                <span className="font-medium">Academic Year:</span>{" "}
                {kuppi.academicYear || "—"}
              </p>
              <p>
                <span className="font-medium">Tutor:</span>{" "}
                {kuppi.tutorFullName || "—"}
              </p>
            </div>
          </div>

          {/* Academic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Academic Information
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
              <p>
                <span className="font-medium">University:</span>{" "}
                {kuppi.universityName || "—"}
              </p>
              <p>
                <span className="font-medium">Department:</span>{" "}
                {kuppi.departmentName || "—"}
              </p>
              <p>
                <span className="font-medium">Degree:</span>{" "}
                {kuppi.degreeName || "—"}
              </p>
              <p>
                <span className="font-medium">Subject:</span>{" "}
                {kuppi.subjectName || kuppi.subject?.name || "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="px-6 py-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Description
          </h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700 whitespace-pre-wrap">
              {kuppi.description || "No description provided."}
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="px-6 py-6 border-t border-gray-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Content</h3>

          {kuppi.contents && kuppi.contents.length > 0 ? (
            <div className="space-y-6">
              {kuppi.contents.map((content, index) => (
                <div
                  key={content.id || index}
                  className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm"
                >
                  <h4 className="text-lg font-medium text-gray-900 mb-2">
                    {content.title || `Content ${index + 1}`}
                  </h4>

                  <p className="text-sm text-gray-500 mb-3">
                    Type: <span className="font-medium">{content.type}</span>
                  </p>

                  {content.type === "VIDEO" && content.url && (
                    <div className="mt-3">
                      <div className="mx-auto w-full max-w-3xl">
                        <div className="relative pt-[56.25%] rounded-lg overflow-hidden shadow-md">
                          <iframe
                            className="absolute inset-0 w-full h-full"
                            src={content.url.replace("watch?v=", "embed/")}
                            title={content.title || "Video content"}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>

                        <div className="mt-3 text-center">
                          <a
                            href={content.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Watch on YouTube →
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {content.type === "DOCUMENT" && content.textDescription && (
                    <div className="mt-3 bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                        {content.textDescription}
                      </p>
                    </div>
                  )}

                  {!content.url && content.type === "VIDEO" && (
                    <p className="text-sm text-amber-600 mt-2">
                      Video URL not available
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500 italic">
              No content has been added to this Kuppi yet.
            </div>
          )}
        </div>

        {/* Edit button - only for owner tutor */}
        {user?.role === "TUTOR" && (
          <div className="px-6 py-5 border-t border-gray-200 flex justify-end">
            <Link
              to={`/tutor/kuppis/${id}/edit`}
              className="inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-colors"
            >
              Edit Kuppi
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewKuppiDetail;
