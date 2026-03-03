// // src/App.jsx
// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import { AuthProvider } from "./utils/AuthContext";
// import Navbar from "./components/Navbar";
// import ProtectedRoute from "./components/ProtectedRoute";

// // Pages
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import TutorApplication from "./pages/TutorApplication";
// import Dashboard from "./pages/Dashboard";
// import MasterData from "./pages/MasterData";
// import TutorDashboard from "./pages/TutorDashboard";
// import KuppiForm from "./pages/KuppiForm";
// import ViewKuppiDetail from "./pages/ViewKuppiDetail";
// import WithdrawalRequests from "./pages/WithdrawalRequests";
// import NewWithdrawalRequest from "./pages/NewWithdrawalRequest";
// import StudentQuestions from "./pages/StudentQuestions";

// // Student Pages
// import StudentDashboard from "./pages/StudentDashboard";
// import MyUniversitySubjects from "./pages/MyUniversitySubjects";
// import MyUniversityKuppis from "./pages/MyUniversityKuppis";
// import ExploreUniversity from "./pages/ExploreUniversity";
// import ExploreDepartment from "./pages/ExploreDepartment";
// import ExploreDegree from "./pages/ExploreDegree";
// import ExploreAcademicYear from "./pages/ExploreAcademicYear";
// import ExploreKuppis from "./pages/ExploreKuppis";
// import KuppiDetail from "./pages/KuppiDetail";
// // src/App.jsx (updated)
// // Add this import at the top
// import StudentKuppiQuestions from "./pages/StudentKuppiQuestions";
// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="min-h-screen bg-gray-100">
//           <Navbar />
//           <Routes>
//             {/* Public routes */}
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/apply-tutor" element={<TutorApplication />} />

//             {/* Protected routes */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <Dashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Admin only */}
//             <Route
//               path="/master-data"
//               element={
//                 <ProtectedRoute adminOnly={true}>
//                   <MasterData />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Tutor routes */}
//             <Route
//               path="/tutor/dashboard"
//               element={
//                 <ProtectedRoute>
//                   <TutorDashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Kuppi Management */}
//             <Route
//               path="/tutor/kuppis/new"
//               element={
//                 <ProtectedRoute>
//                   <KuppiForm />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/kuppis/:id/edit"
//               element={
//                 <ProtectedRoute>
//                   <KuppiForm />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/kuppis/:id"
//               element={
//                 <ProtectedRoute>
//                   <ViewKuppiDetail />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Withdrawals */}
//             <Route
//               path="/tutor/withdrawals"
//               element={
//                 <ProtectedRoute>
//                   <WithdrawalRequests />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/withdrawals/new"
//               element={
//                 <ProtectedRoute>
//                   <NewWithdrawalRequest />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Questions */}
//             <Route
//               path="/tutor/questions"
//               element={
//                 <ProtectedRoute>
//                   <StudentQuestions />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Student routes */}
//             <Route
//               path="/student/dashboard"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/my-university-subjects"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <MyUniversitySubjects />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/my-university-kuppis/:subjectId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <MyUniversityKuppis />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-university/:universityId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreUniversity />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-department/:departmentId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreDepartment />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-degree/:degreeId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreDegree />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-academic-year/:degreeId/:academicYear"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreAcademicYear />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-kuppis/:subjectId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreKuppis />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/kuppi/:id"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <KuppiDetail />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/student/purchased-kuppi/:id/questions"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <StudentKuppiQuestions />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;

// // src/App.jsx
// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import { AuthProvider } from "./utils/AuthContext";
// import Navbar from "./components/Navbar";
// import ProtectedRoute from "./components/ProtectedRoute";

// // Pages (your existing imports)
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import TutorApplication from "./pages/TutorApplication";
// import Dashboard from "./pages/Dashboard";
// import MasterData from "./pages/MasterData";
// import TutorDashboard from "./pages/TutorDashboard";
// import KuppiForm from "./pages/KuppiForm";
// import ViewKuppiDetail from "./pages/ViewKuppiDetail";
// import WithdrawalRequests from "./pages/WithdrawalRequests";
// import NewWithdrawalRequest from "./pages/NewWithdrawalRequest";
// import StudentQuestions from "./pages/StudentQuestions";
// import StudentDashboard from "./pages/StudentDashboard";
// import MyUniversitySubjects from "./pages/MyUniversitySubjects";
// import MyUniversityKuppis from "./pages/MyUniversityKuppis";
// import ExploreUniversity from "./pages/ExploreUniversity";
// import ExploreDepartment from "./pages/ExploreDepartment";
// import ExploreDegree from "./pages/ExploreDegree";
// import ExploreAcademicYear from "./pages/ExploreAcademicYear";
// import ExploreKuppis from "./pages/ExploreKuppis";
// import KuppiDetail from "./pages/KuppiDetail";
// import StudentKuppiQuestions from "./pages/StudentKuppiQuestions";

// // NEW IMPORT
// import PurchasedKuppis from "./pages/PurchasedKuppis";

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
//           <Navbar />
//           <Routes>
//             {/* Public */}
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/apply-tutor" element={<TutorApplication />} />

//             {/* Protected */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <Dashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Admin */}
//             <Route
//               path="/master-data"
//               element={
//                 <ProtectedRoute adminOnly={true}>
//                   <MasterData />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Tutor */}
//             <Route
//               path="/tutor/dashboard"
//               element={
//                 <ProtectedRoute>
//                   <TutorDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/kuppis/new"
//               element={
//                 <ProtectedRoute>
//                   <KuppiForm />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/kuppis/:id/edit"
//               element={
//                 <ProtectedRoute>
//                   <KuppiForm />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/kuppis/:id"
//               element={
//                 <ProtectedRoute>
//                   <ViewKuppiDetail />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/withdrawals"
//               element={
//                 <ProtectedRoute>
//                   <WithdrawalRequests />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/withdrawals/new"
//               element={
//                 <ProtectedRoute>
//                   <NewWithdrawalRequest />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tutor/questions"
//               element={
//                 <ProtectedRoute>
//                   <StudentQuestions />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Student */}
//             <Route
//               path="/student/dashboard"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/my-university-subjects"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <MyUniversitySubjects />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/my-university-kuppis/:subjectId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <MyUniversityKuppis />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-university/:universityId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreUniversity />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-department/:departmentId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreDepartment />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-degree/:degreeId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreDegree />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-academic-year/:degreeId/:academicYear"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreAcademicYear />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/explore-kuppis/:subjectId"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <ExploreKuppis />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/kuppi/:id"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <KuppiDetail />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/purchased-kuppi/:id/questions"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <StudentKuppiQuestions />
//                 </ProtectedRoute>
//               }
//             />

//             {/* NEW ROUTE */}
//             <Route
//               path="/student/purchased-kuppis"
//               element={
//                 <ProtectedRoute studentOnly={true}>
//                   <PurchasedKuppis />
//                 </ProtectedRoute>
//               }
//             />

//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;

// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./utils/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleBasedRedirect from "./components/RoleBasedRedirect";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import TutorApplication from "./pages/TutorApplication";
import Dashboard from "./pages/Dashboard";
import MasterData from "./pages/MasterData";
import TutorDashboard from "./pages/TutorDashboard";
import KuppiForm from "./pages/KuppiForm";
import ViewKuppiDetail from "./pages/ViewKuppiDetail";
import WithdrawalRequests from "./pages/WithdrawalRequests";
import NewWithdrawalRequest from "./pages/NewWithdrawalRequest";
import StudentQuestions from "./pages/StudentQuestions";
import StudentDashboard from "./pages/StudentDashboard";
import MyUniversitySubjects from "./pages/MyUniversitySubjects";
import MyUniversityKuppis from "./pages/MyUniversityKuppis";
import ExploreUniversity from "./pages/ExploreUniversity";
import ExploreDepartment from "./pages/ExploreDepartment";
import ExploreDegree from "./pages/ExploreDegree";
import ExploreAcademicYear from "./pages/ExploreAcademicYear";
import ExploreKuppis from "./pages/ExploreKuppis";
import KuppiDetail from "./pages/KuppiDetail";
import StudentKuppiQuestions from "./pages/StudentKuppiQuestions";
import PurchasedKuppis from "./pages/PurchasedKuppis";
import Unauthorized from "./pages/Unauthorized";
import StudentProfile from "./pages/StudentProfile";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/apply-tutor" element={<TutorApplication />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Root Route - Role Based Redirect */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <RoleBasedRedirect />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/master-data"
              element={
                <ProtectedRoute adminOnly={true}>
                  <MasterData />
                </ProtectedRoute>
              }
            />

            <Route
              path="/student/profile"
              element={
                <ProtectedRoute studentOnly={true}>
                  <StudentProfile />
                </ProtectedRoute>
              }
            />

            {/* Tutor Routes */}
            <Route
              path="/tutor/dashboard"
              element={
                <ProtectedRoute tutorOnly={true}>
                  <TutorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tutor/kuppis/new"
              element={
                <ProtectedRoute tutorOnly={true}>
                  <KuppiForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tutor/kuppis/:id/edit"
              element={
                <ProtectedRoute tutorOnly={true}>
                  <KuppiForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tutor/kuppis/:id"
              element={
                <ProtectedRoute tutorOnly={true}>
                  <ViewKuppiDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tutor/withdrawals"
              element={
                <ProtectedRoute tutorOnly={true}>
                  <WithdrawalRequests />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tutor/withdrawals/new"
              element={
                <ProtectedRoute tutorOnly={true}>
                  <NewWithdrawalRequest />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tutor/questions"
              element={
                <ProtectedRoute tutorOnly={true}>
                  <StudentQuestions />
                </ProtectedRoute>
              }
            />

            {/* Student Routes */}
            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute studentOnly={true}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/my-university-subjects"
              element={
                <ProtectedRoute studentOnly={true}>
                  <MyUniversitySubjects />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/my-university-kuppis/:subjectId"
              element={
                <ProtectedRoute studentOnly={true}>
                  <MyUniversityKuppis />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/explore-university/:universityId"
              element={
                <ProtectedRoute studentOnly={true}>
                  <ExploreUniversity />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/explore-department/:departmentId"
              element={
                <ProtectedRoute studentOnly={true}>
                  <ExploreDepartment />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/explore-degree/:degreeId"
              element={
                <ProtectedRoute studentOnly={true}>
                  <ExploreDegree />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/explore-academic-year/:degreeId/:academicYear"
              element={
                <ProtectedRoute studentOnly={true}>
                  <ExploreAcademicYear />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/explore-kuppis/:subjectId"
              element={
                <ProtectedRoute studentOnly={true}>
                  <ExploreKuppis />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/kuppi/:id"
              element={
                <ProtectedRoute studentOnly={true}>
                  <KuppiDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/purchased-kuppi/:id/questions"
              element={
                <ProtectedRoute studentOnly={true}>
                  <StudentKuppiQuestions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/purchased-kuppis"
              element={
                <ProtectedRoute studentOnly={true}>
                  <PurchasedKuppis />
                </ProtectedRoute>
              }
            />

            {/* Catch all route - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
