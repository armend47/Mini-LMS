import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import studentsReducer from '../features/students/studentsSlice';
import coursesReducer from '../features/courses/coursesSlice';
import enrollmentsReducer from '../features/enrollments/enrollmentsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    students: studentsReducer,
    courses: coursesReducer,
    enrollments: enrollmentsReducer,
  },
});

export default store;