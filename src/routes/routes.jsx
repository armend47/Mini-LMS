import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../features/auth/LoginPage';
import PrivateRoute from '../features/auth/PrivateRoute';
import AppLayout from '../components/AppLayout';
import StudentsPage from '../features/students/StudentsPage';
import CoursesPage from '../features/courses/CoursesPage';
import EnrollmentsPage from '../features/enrollments/EnrollmentsPage';
import ProfilePage from '../features/profile/ProfilePage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route 
        path="/students" 
        element={
          <PrivateRoute>
            <AppLayout>
              <StudentsPage />
            </AppLayout>
          </PrivateRoute>
        } 
      />
      <Route 
        path="/courses" 
        element={
          <PrivateRoute>
            <AppLayout>
              <CoursesPage />
            </AppLayout>
          </PrivateRoute>
        } 
      />
      <Route 
        path="/enrollments" 
        element={
          <PrivateRoute>
            <AppLayout>
              <EnrollmentsPage />
            </AppLayout>
          </PrivateRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <PrivateRoute>
            <AppLayout>
              <ProfilePage />
            </AppLayout>
          </PrivateRoute>
        } 
      />
      <Route path="/" element={<Navigate to="/students" replace />} />
    </Routes>
  );
}

export default AppRoutes;