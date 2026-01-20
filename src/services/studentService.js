// // // // src/services/studentService.js
// // // import API from "./api";

// // // const studentService = {
// // //   // Dashboard
// // //   getStudentDashboard: async () => {
// // //     const response = await API.get("/student/dashboard");
// // //     return response.data;
// // //   },

// // //   // My University
// // //   getMyUniversitySubjects: async () => {
// // //     const response = await API.get("/student/my-university-subjects");
// // //     return response.data;
// // //   },

// // //   getMyUniversityKuppis: async (subjectId) => {
// // //     const response = await API.get(
// // //       `/student/my-university-kuppis?subjectId=${subjectId}`
// // //     );
// // //     return response.data;
// // //   },

// // //   // Explore Other Universities
// // //   getAllUniversities: async () => {
// // //     const response = await API.get("/student/all-universities");
// // //     return response.data;
// // //   },

// // //   // Use student endpoints instead of admin endpoints
// // //   getUniversityById: async (universityId) => {
// // //     const response = await API.get(`/student/university/${universityId}`);
// // //     return response.data;
// // //   },

// // //   getDepartmentsByUniversity: async (universityId) => {
// // //     const response = await API.get(`/student/departments/${universityId}`);
// // //     return response.data;
// // //   },

// // //   getDepartmentById: async (departmentId) => {
// // //     const response = await API.get(`/student/department/${departmentId}`);
// // //     return response.data;
// // //   },

// // //   getDegreesByDepartment: async (departmentId) => {
// // //     const response = await API.get(`/student/degrees/${departmentId}`);
// // //     return response.data;
// // //   },

// // //   getDegreeById: async (degreeId) => {
// // //     const response = await API.get(`/student/degree/${degreeId}`);
// // //     return response.data;
// // //   },

// // //   getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
// // //     const response = await API.get(
// // //       `/student/subjects/${degreeId}/${academicYear}`
// // //     );
// // //     return response.data;
// // //   },

// // //   getSubjectById: async (subjectId) => {
// // //     const response = await API.get(`/student/subject/${subjectId}`);
// // //     return response.data;
// // //   },

// // //   getKuppisBySubject: async (subjectId) => {
// // //     const response = await API.get(
// // //       `/student/explore-kuppis?subjectId=${subjectId}`
// // //     );
// // //     return response.data;
// // //   },

// // //   // Kuppi Details
// // //   getKuppiById: async (id) => {
// // //     const response = await API.get(`/kuppis/${id}/view`);
// // //     return response.data;
// // //   },

// // //   checkEnrollment: async (kuppiId) => {
// // //     const response = await API.get(`/enrollments/check/${kuppiId}`);
// // //     return response.data;
// // //   },

// // //   getPurchasedKuppis: async () => {
// // //     const response = await API.get("/student/purchased-kuppis");
// // //     return response.data;
// // //   },

// // //   createQuestion: async (questionData) => {
// // //     const response = await API.post("/questions", questionData);
// // //     return response.data;
// // //   },

// // //   getQuestionsByKuppi: async (kuppiId) => {
// // //     const response = await API.get(`/questions/kuppi/${kuppiId}`);
// // //     return response.data;
// // //   },

// // //   // New methods for rating
// // //   submitRating: async (kuppiId, rating) => {
// // //     const response = await API.post(`/reviews`, {
// // //       kuppiId,
// // //       rating,
// // //     });
// // //     return response.data;
// // //   },

// // //   getUserRating: async (kuppiId) => {
// // //     const response = await API.get(`/reviews/user/${kuppiId}`);
// // //     return response.data;
// // //   },
// // // };

// // // export default studentService;

// // // src/services/studentService.js (updated)
// // import API from "./api";

// // const studentService = {
// //   // Dashboard
// //   getStudentDashboard: async () => {
// //     const response = await API.get("/student/dashboard");
// //     return response.data;
// //   },

// //   // My University
// //   getMyUniversitySubjects: async () => {
// //     const response = await API.get("/student/my-university-subjects");
// //     return response.data;
// //   },

// //   getMyUniversityKuppis: async (subjectId) => {
// //     const response = await API.get(
// //       `/student/my-university-kuppis?subjectId=${subjectId}`
// //     );
// //     return response.data;
// //   },

// //   // Explore Other Universities - Use public endpoint
// //   getAllUniversities: async () => {
// //     try {
// //       // Try the student endpoint first (for authenticated users)
// //       const response = await API.get("/student/all-universities");
// //       return response.data;
// //     } catch (error) {
// //       // If that fails, try the public endpoint
// //       const response = await API.get("/public/universities");
// //       return response.data;
// //     }
// //   },

// //   // Use student endpoints instead of admin endpoints
// //   getUniversityById: async (universityId) => {
// //     const response = await API.get(`/student/university/${universityId}`);
// //     return response.data;
// //   },

// //   getDepartmentsByUniversity: async (universityId) => {
// //     const response = await API.get(`/student/departments/${universityId}`);
// //     return response.data;
// //   },

// //   getDepartmentById: async (departmentId) => {
// //     const response = await API.get(`/student/department/${departmentId}`);
// //     return response.data;
// //   },

// //   getDegreesByDepartment: async (departmentId) => {
// //     const response = await API.get(`/student/degrees/${departmentId}`);
// //     return response.data;
// //   },

// //   getDegreeById: async (degreeId) => {
// //     const response = await API.get(`/student/degree/${degreeId}`);
// //     return response.data;
// //   },

// //   getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
// //     const response = await API.get(
// //       `/student/subjects/${degreeId}/${academicYear}`
// //     );
// //     return response.data;
// //   },

// //   getSubjectById: async (subjectId) => {
// //     const response = await API.get(`/student/subject/${subjectId}`);
// //     return response.data;
// //   },

// //   getKuppisBySubject: async (subjectId) => {
// //     const response = await API.get(
// //       `/student/explore-kuppis?subjectId=${subjectId}`
// //     );
// //     return response.data;
// //   },

// //   // Kuppi Details
// //   getKuppiById: async (id) => {
// //     const response = await API.get(`/kuppis/${id}/view`);
// //     return response.data;
// //   },

// //   checkEnrollment: async (kuppiId) => {
// //     const response = await API.get(`/enrollments/check/${kuppiId}`);
// //     return response.data;
// //   },

// //   getPurchasedKuppis: async () => {
// //     const response = await API.get("/student/purchased-kuppis");
// //     return response.data;
// //   },

// //   createQuestion: async (questionData) => {
// //     const response = await API.post("/questions", questionData);
// //     return response.data;
// //   },

// //   getQuestionsByKuppi: async (kuppiId) => {
// //     const response = await API.get(`/questions/kuppi/${kuppiId}`);
// //     return response.data;
// //   },

// //   // New methods for rating
// //   submitRating: async (kuppiId, rating, comment) => {
// //     const response = await API.post(`/reviews`, {
// //       kuppiId,
// //       rating,
// //       comment,
// //     });
// //     return response.data;
// //   },

// //   getUserRating: async (kuppiId) => {
// //     const response = await API.get(`/reviews/user/${kuppiId}`);
// //     return response.data;
// //   },
// // };

// // export default studentService;

// // src/services/studentService.js (updated)
// import API from "./api";

// const studentService = {
//   // Dashboard
//   getStudentDashboard: async () => {
//     const response = await API.get("/student/dashboard");
//     return response.data;
//   },

//   // My University
//   getMyUniversitySubjects: async () => {
//     const response = await API.get("/student/my-university-subjects");
//     return response.data;
//   },

//   getMyUniversityKuppis: async (subjectId) => {
//     const response = await API.get(
//       `/student/my-university-kuppis?subjectId=${subjectId}`,
//     );
//     return response.data;
//   },

//   // Use public endpoints for registration
//   getAllUniversities: async () => {
//     const response = await API.get("/public/universities");
//     return response.data;
//   },

//   getDepartmentsByUniversity: async (universityId) => {
//     const response = await API.get(
//       `/public/departments/university/${universityId}`,
//     );
//     return response.data;
//   },

//   getDegreesByDepartment: async (departmentId) => {
//     const response = await API.get(
//       `/public/degrees/department/${departmentId}`,
//     );
//     return response.data;
//   },

//   // Use student endpoints instead of admin endpoints
//   getUniversityById: async (universityId) => {
//     const response = await API.get(`/student/university/${universityId}`);
//     return response.data;
//   },

//   getDepartmentById: async (departmentId) => {
//     const response = await API.get(`/student/department/${departmentId}`);
//     return response.data;
//   },

//   getDegreeById: async (degreeId) => {
//     const response = await API.get(`/student/degree/${degreeId}`);
//     return response.data;
//   },

//   getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
//     const response = await API.get(
//       `/student/subjects/${degreeId}/${academicYear}`,
//     );
//     return response.data;
//   },

//   getSubjectById: async (subjectId) => {
//     const response = await API.get(`/student/subject/${subjectId}`);
//     return response.data;
//   },

//   getKuppisBySubject: async (subjectId) => {
//     const response = await API.get(
//       `/student/explore-kuppis?subjectId=${subjectId}`,
//     );
//     return response.data;
//   },

//   // Kuppi Details
//   getKuppiById: async (id) => {
//     const response = await API.get(`/kuppis/${id}/view`);
//     return response.data;
//   },

//   checkEnrollment: async (kuppiId) => {
//     const response = await API.get(`/enrollments/check/${kuppiId}`);
//     return response.data;
//   },

//   getPurchasedKuppis: async () => {
//     const response = await API.get("/student/purchased-kuppis");
//     return response.data;
//   },

//   createQuestion: async (questionData) => {
//     const response = await API.post("/questions", questionData);
//     return response.data;
//   },

//   getQuestionsByKuppi: async (kuppiId) => {
//     const response = await API.get(`/questions/kuppi/${kuppiId}`);
//     return response.data;
//   },

//   // New methods for rating
//   submitRating: async (kuppiId, rating, comment) => {
//     const response = await API.post(`/reviews`, {
//       kuppiId,
//       rating,
//       comment,
//     });
//     return response.data;
//   },

//   getUserRating: async (kuppiId) => {
//     const response = await API.get(`/reviews/user/${kuppiId}`);
//     return response.data;
//   },

//   // src/services/studentService.js (add this method)
//   // Add this method to the existing studentService object
//   getRecommendations: async () => {
//     const response = await API.get("/student/dashboard/recommendations");
//     return response.data;
//   },
// };

// export default studentService;

// src/services/studentService.js
import API from "./api";

const studentService = {
  // Dashboard
  getStudentDashboard: async () => {
    const response = await API.get("/student/dashboard");
    return response.data;
  },

  // My University
  getMyUniversitySubjects: async () => {
    const response = await API.get("/student/my-university-subjects");
    return response.data;
  },

  getMyUniversityKuppis: async (subjectId) => {
    const response = await API.get(
      `/student/my-university-kuppis?subjectId=${subjectId}`,
    );
    return response.data;
  },

  // Use public endpoints for registration
  getAllUniversities: async () => {
    const response = await API.get("/public/universities");
    return response.data;
  },

  getDepartmentsByUniversity: async (universityId) => {
    const response = await API.get(
      `/public/departments/university/${universityId}`,
    );
    return response.data;
  },

  getDegreesByDepartment: async (departmentId) => {
    const response = await API.get(
      `/public/degrees/department/${departmentId}`,
    );
    return response.data;
  },

  // Use student endpoints instead of admin endpoints
  getUniversityById: async (universityId) => {
    const response = await API.get(`/student/university/${universityId}`);
    return response.data;
  },

  getDepartmentById: async (departmentId) => {
    const response = await API.get(`/student/department/${departmentId}`);
    return response.data;
  },

  getDegreeById: async (degreeId) => {
    const response = await API.get(`/student/degree/${degreeId}`);
    return response.data;
  },

  getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
    const response = await API.get(
      `/student/subjects/${degreeId}/${academicYear}`,
    );
    return response.data;
  },

  getSubjectById: async (subjectId) => {
    const response = await API.get(`/student/subject/${subjectId}`);
    return response.data;
  },

  getKuppisBySubject: async (subjectId) => {
    const response = await API.get(
      `/student/explore-kuppis?subjectId=${subjectId}`,
    );
    return response.data;
  },

  // Kuppi Details - Using the /view endpoint which includes imageUrl
  getKuppiById: async (id) => {
    const response = await API.get(`/kuppis/${id}/view`);
    return response.data;
  },

  checkEnrollment: async (kuppiId) => {
    const response = await API.get(`/enrollments/check/${kuppiId}`);
    return response.data;
  },

  getPurchasedKuppis: async () => {
    const response = await API.get("/student/purchased-kuppis");
    return response.data;
  },

  createQuestion: async (questionData) => {
    const response = await API.post("/questions", questionData);
    return response.data;
  },

  getQuestionsByKuppi: async (kuppiId) => {
    const response = await API.get(`/questions/kuppi/${kuppiId}`);
    return response.data;
  },

  // New methods for rating
  submitRating: async (kuppiId, rating, comment) => {
    const response = await API.post(`/reviews`, {
      kuppiId,
      rating,
      comment,
    });
    return response.data;
  },

  getUserRating: async (kuppiId) => {
    const response = await API.get(`/reviews/user/${kuppiId}`);
    return response.data;
  },

  // Add this method to the existing studentService object
  getRecommendations: async () => {
    const response = await API.get("/student/dashboard/recommendations");
    return response.data;
  },
};

export default studentService;
