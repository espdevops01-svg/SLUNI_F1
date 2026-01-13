// // // src/services/studentService.js
// // import API from "./api";

// // const studentService = {
// //   // Dashboard
// //   getStudentDashboard: async () => {
// //     const response = await API.get("/student/dashboard");
// //     return response.data;
// //   },

// //   // My University Kuppis
// //   getMyUniversityKuppis: async () => {
// //     const response = await API.get("/student/my-university-kuppis");
// //     return response.data;
// //   },

// //   // Explore Kuppis
// //   getAllUniversities: async () => {
// //     const response = await API.get("/student/all-universities");
// //     return response.data;
// //   },

// //   getDepartmentsByUniversity: async (universityId) => {
// //     const response = await API.get(`/departments/university/${universityId}`);
// //     return response.data;
// //   },

// //   getDegreesByDepartment: async (departmentId) => {
// //     const response = await API.get(`/degrees/department/${departmentId}`);
// //     return response.data;
// //   },

// //   getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
// //     const response = await API.get(
// //       `/subjects/degree/${degreeId}/year/${academicYear}`
// //     );
// //     return response.data;
// //   },

// //   exploreKuppis: async (filters) => {
// //     const params = new URLSearchParams();

// //     Object.entries(filters).forEach(([key, value]) => {
// //       if (value) params.append(key, value);
// //     });

// //     const response = await API.get(`/student/explore-kuppis?${params}`);
// //     return response.data;
// //   },

// //   // Kuppi Details
// //   getKuppiById: async (id) => {
// //     const response = await API.get(`/kuppis/${id}/view`);
// //     return response.data;
// //   },
// // };

// // export default studentService;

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
//       `/student/my-university-kuppis?subjectId=${subjectId}`
//     );
//     return response.data;
//   },

//   // Explore Other Universities
//   getAllUniversities: async () => {
//     const response = await API.get("/student/all-universities");
//     return response.data;
//   },

//   getUniversityById: async (universityId) => {
//     const response = await API.get(`/admin/universities/${universityId}`);
//     return response.data;
//   },

//   getDepartmentsByUniversity: async (universityId) => {
//     const response = await API.get(`/student/departments/${universityId}`);
//     return response.data;
//   },

//   getDepartmentById: async (departmentId) => {
//     const response = await API.get(`/admin/departments/${departmentId}`);
//     return response.data;
//   },

//   getDegreesByDepartment: async (departmentId) => {
//     const response = await API.get(`/student/degrees/${departmentId}`);
//     return response.data;
//   },

//   getDegreeById: async (degreeId) => {
//     const response = await API.get(`/admin/degrees/${degreeId}`);
//     return response.data;
//   },

//   getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
//     const response = await API.get(
//       `/student/subjects/${degreeId}/${academicYear}`
//     );
//     return response.data;
//   },

//   getSubjectById: async (subjectId) => {
//     const response = await API.get(`/admin/subjects/${subjectId}`);
//     return response.data;
//   },

//   getKuppisBySubject: async (subjectId) => {
//     const response = await API.get(
//       `/student/explore-kuppis?subjectId=${subjectId}`
//     );
//     return response.data;
//   },

//   // Kuppi Details
//   getKuppiById: async (id) => {
//     const response = await API.get(`/kuppis/${id}/view`);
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
      `/student/my-university-kuppis?subjectId=${subjectId}`
    );
    return response.data;
  },

  // Explore Other Universities
  getAllUniversities: async () => {
    const response = await API.get("/student/all-universities");
    return response.data;
  },

  // Use student endpoints instead of admin endpoints
  getUniversityById: async (universityId) => {
    const response = await API.get(`/student/university/${universityId}`);
    return response.data;
  },

  getDepartmentsByUniversity: async (universityId) => {
    const response = await API.get(`/student/departments/${universityId}`);
    return response.data;
  },

  getDepartmentById: async (departmentId) => {
    const response = await API.get(`/student/department/${departmentId}`);
    return response.data;
  },

  getDegreesByDepartment: async (departmentId) => {
    const response = await API.get(`/student/degrees/${departmentId}`);
    return response.data;
  },

  getDegreeById: async (degreeId) => {
    const response = await API.get(`/student/degree/${degreeId}`);
    return response.data;
  },

  getSubjectsByDegreeAndYear: async (degreeId, academicYear) => {
    const response = await API.get(
      `/student/subjects/${degreeId}/${academicYear}`
    );
    return response.data;
  },

  getSubjectById: async (subjectId) => {
    const response = await API.get(`/student/subject/${subjectId}`);
    return response.data;
  },

  getKuppisBySubject: async (subjectId) => {
    const response = await API.get(
      `/student/explore-kuppis?subjectId=${subjectId}`
    );
    return response.data;
  },

  // Kuppi Details
  getKuppiById: async (id) => {
    const response = await API.get(`/kuppis/${id}/view`);
    return response.data;
  },
};

export default studentService;
