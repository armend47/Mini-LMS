import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async () => {
    const response = await fetch('http://localhost:4000/courses');
    if (!response.ok) {
      throw new Error('Failed to fetch courses');
    }
    return response.json();
  }
);

export const addCourse = createAsyncThunk(
  'courses/addCourse',
  async (courseData) => {
    const response = await fetch('http://localhost:4000/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(courseData),
    });
    if (!response.ok) {
      throw new Error('Failed to add course');
    }
    return response.json();
  }
);

export const editCourse = createAsyncThunk(
  'courses/editCourse',
  async ({ id, ...courseData }) => {
    const response = await fetch(`http://localhost:4000/courses/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(courseData),
    });
    if (!response.ok) {
      throw new Error('Failed to edit course');
    }
    return response.json();
  }
);

export const deleteCourse = createAsyncThunk(
  'courses/deleteCourse',
  async (id) => {
    const response = await fetch(`http://localhost:4000/courses/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete course');
    }
    return id;
  }
);

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch courses
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Add course
      .addCase(addCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })
      .addCase(addCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Edit course
      .addCase(editCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editCourse.fulfilled, (state, action) => {
        state.loading = false;
        // Convert both IDs to strings for comparison to handle mixed types
        const index = state.list.findIndex(course => String(course.id) === String(action.payload.id));
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(editCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Delete course
      .addCase(deleteCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.loading = false;
        // Convert both IDs to strings for comparison to handle mixed types
        state.list = state.list.filter(course => String(course.id) !== String(action.payload));
      })
      .addCase(deleteCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default coursesSlice.reducer;