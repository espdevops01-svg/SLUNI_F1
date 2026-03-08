// // src/services/studentService.js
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

//   // Kuppi Details - Using the /view endpoint which includes imageUrl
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

//   // Update this method to use the new endpoint
//   getMyQuestionsByKuppi: async (kuppiId) => {
//     const response = await API.get(`/questions/kuppi/${kuppiId}/my-questions`);
//     return response.data;
//   },

//   // Keep the original if needed for tutor view
//   getAllQuestionsByKuppi: async (kuppiId) => {
//     const response = await API.get(`/questions/kuppi/${kuppiId}`);
//     return response.data;
//   },

//   getUserRating: async (kuppiId) => {
//     const response = await API.get(`/reviews/user/${kuppiId}`);
//     return response.data;
//   },

//   // Add this method to the existing studentService object
//   getRecommendations: async () => {
//     const response = await API.get("/student/dashboard/recommendations");
//     return response.data;
//   },

//   getStudentProfile: async () => {
//     const response = await API.get("/student/profile");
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

  // UPDATED: Get only the current student's questions for a specific kuppi
  getMyQuestionsByKuppi: async (kuppiId) => {
    const response = await API.get(`/questions/kuppi/${kuppiId}/my-questions`);
    return response.data;
  },

  // Keep this for tutor view or admin purposes
  getAllQuestionsByKuppi: async (kuppiId) => {
    const response = await API.get(`/questions/kuppi/${kuppiId}`);
    return response.data;
  },

  createQuestion: async (questionData) => {
    const response = await API.post("/questions", questionData);
    return response.data;
  },

  deleteQuestion: async (questionId) => {
    const response = await API.delete(`/questions/${questionId}`);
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

  getStudentProfile: async () => {
    const response = await API.get("/student/profile");
    return response.data;
  },
};

export default studentService;
