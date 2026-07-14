
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";

import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import VerifyOtp from "../pages/auth/VerifyOtp";

import AdminDashboard from "../pages/admin/AdminDashboard";
import StudentDashboard from "../pages/student/StudentDashboard";
import TeacherDashboard from "../pages/teacher/TeacherDashboard";
import PendingUsers from "../pages/admin/PendingUsers";

import ManageUsers from "../pages/admin/ManageUsers";
import UploadPaper from "../pages/teacher/UploadPaper";
import ManagePapers from "../pages/teacher/ManagePapers";
import EvaluateResponses from "../pages/teacher/EvaluateResponses";
import TeacherAnalytics from "../pages/teacher/TeacherAnalytics";

import AvailableExams from "../pages/student/AvailableExams";
import AttendExam from "../pages/student/AttendExam";
import MyResults from "../pages/student/MyResults";
import StudentPerformance from "../pages/student/StudentPerformance";
import EditPaper from "../pages/teacher/EditPaper";
import CreateQuestionPaper from "../pages/teacher/CreateQuestionPaper";
import ManualMarksEntry from "../pages/teacher/ManualMarksEntry";
import UploadedPaperAnalysis from "../pages/teacher/UploadedPaperAnalysis";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/verify-otp"
        element={<VerifyOtp />}
      />
       <Route
  path="/admin/pending-users"
  element={<PendingUsers />}
/>

<Route
  path="/admin/manage-users"
  element={<ManageUsers />}
/>
      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      <Route
        path="/student/dashboard"
        element={<StudentDashboard />}
      />

      <Route
        path="/teacher/dashboard"
        element={<TeacherDashboard />}
      />
      <Route
  path="/teacher/upload-paper"
  element={<UploadPaper />}
/>

<Route
  path="/teacher/manage-papers"
  element={<ManagePapers />}
/>

<Route
  path="/teacher/evaluate"
  element={<EvaluateResponses />}
/>

<Route
  path="/teacher/analytics"
  element={<TeacherAnalytics />}
/>
<Route
  path="/student/exams"
  element={<AvailableExams />}
/>
<Route
  path="/teacher/edit-paper/:paperId"
  element={<EditPaper />}
/>

<Route
  path="/student/attend/:paperId"
  element={<AttendExam />}
/>

<Route
  path="/student/results"
  element={<MyResults />}
/>

<Route
  path="/student/performance"
  element={<StudentPerformance />}
/>
<Route
  path="/teacher/manage-papers"
  element={<ManagePapers />}
/>

<Route
  path="/teacher/create-paper"
  element={<CreateQuestionPaper />}
/>
<Route
  path="/teacher/manual-marks"
  element={<ManualMarksEntry />}
/>

<Route
  path="/teacher/paper-analysis"
  element={
    <UploadedPaperAnalysis />
  }
/>
    </Routes>
  );
}

export default AppRoutes;