import { configureStore } from '@reduxjs/toolkit';
import authSlice from '../features/auth/authSlice';
import studentsSlice from '../features/students/studentsSlice';
import coursesSlice from '../features/courses/coursesSlice';
import enrollmentsSlice from '../features/enrollments/enrollmentsSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    students: studentsSlice,
    courses: coursesSlice,
    enrollments: enrollmentsSlice,
  },
});