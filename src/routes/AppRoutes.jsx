import { Route, Routes } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import HomePage from '../pages/public/HomePage';
import ExplorePage from '../pages/public/ExplorePage';
import NoteDetailsPage from '../pages/public/NoteDetailsPage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import AboutPage from '../pages/public/AboutPage';
import NotFoundPage from '../pages/public/NotFoundPage';
import StudentDashboardPage from '../pages/student/StudentDashboardPage';
import PhasePlaceholderPage from '../pages/student/PhasePlaceholderPage';

/**
 * Central React Router route definitions for public and student dashboard pages.
 */
export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/notes/:id" element={<NoteDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Student Dashboard Routes */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<StudentDashboardPage />} />
        <Route
          path="upload"
          element={
            <PhasePlaceholderPage
              title="Upload Notes"
              phase="Phase 3"
              description="Upload PDF, DOC, and DOCX study resources with validation and Supabase Storage."
            />
          }
        />
        <Route
          path="my-uploads"
          element={
            <PhasePlaceholderPage
              title="My Uploads"
              phase="Phase 3"
              description="Manage, edit, and delete your uploaded study documents."
            />
          }
        />
        <Route
          path="bookmarks"
          element={
            <PhasePlaceholderPage
              title="My Bookmarks"
              phase="Phase 3"
              description="Access and organize your saved study resources."
            />
          }
        />
        <Route
          path="ai-assistant"
          element={
            <PhasePlaceholderPage
              title="AI Study Assistant"
              phase="Phase 4"
              description="Summarize documents, ask grounded questions, explain concepts, and generate revision notes."
            />
          }
        />
        <Route
          path="ai-quiz"
          element={
            <PhasePlaceholderPage
              title="AI Quiz Generator"
              phase="Phase 4"
              description="Generate interactive MCQs from your study materials with instant scoring."
            />
          }
        />
        <Route
          path="activity"
          element={
            <PhasePlaceholderPage
              title="My Activity"
              phase="Phase 2–4"
              description="Review recent uploads, downloads, bookmarks, reviews, and AI sessions."
            />
          }
        />
        <Route
          path="profile"
          element={
            <PhasePlaceholderPage
              title="My Profile"
              phase="Phase 2"
              description="Update your student profile, college, course, branch, and bio."
            />
          }
        />
      </Route>
    </Routes>
  );
}
