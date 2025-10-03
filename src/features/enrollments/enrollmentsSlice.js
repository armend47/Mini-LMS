import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchEnrollments = createAsyncThunk(
  'enrollments/fetchEnrollments',
  async () => {
    const response = await fetch('http://localhost:4000/enrollments');
    if (!response.ok) {
      throw new Error('Failed to fetch enrollments');
    }
    return response.json();
  }
);

export const addEnrollment = createAsyncThunk(
  'enrollments/addEnrollment',
  async (enrollmentData) => {
    const response = await fetch('http://localhost:4000/enrollments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(enrollmentData),
    });
    if (!response.ok) {
      throw new Error('Failed to add enrollment');
    }
    return response.json();
  }
);

export const editEnrollment = createAsyncThunk(
  'enrollments/editEnrollment',
  async ({ id, ...enrollmentData }) => {
    const response = await fetch(`http://localhost:4000/enrollments/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(enrollmentData),
    });
    if (!response.ok) {
      throw new Error('Failed to edit enrollment');
    }
    return response.json();
  }
);

export const deleteEnrollment = createAsyncThunk(
  'enrollments/deleteEnrollment',
  async (id) => {
    const response = await fetch(`http://localhost:4000/enrollments/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete enrollment');
    }
    return id;
  }
);

const enrollmentsSlice = createSlice({
  name: 'enrollments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch enrollments
      .addCase(fetchEnrollments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEnrollments.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchEnrollments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Add enrollment
      .addCase(addEnrollment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addEnrollment.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })
      .addCase(addEnrollment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Edit enrollment
      .addCase(editEnrollment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editEnrollment.fulfilled, (state, action) => {
        state.loading = false;
        // Convert both IDs to strings for comparison to handle mixed types
        const index = state.list.findIndex(enrollment => String(enrollment.id) === String(action.payload.id));
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(editEnrollment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Delete enrollment
      .addCase(deleteEnrollment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteEnrollment.fulfilled, (state, action) => {
        state.loading = false;
        // Convert both IDs to strings for comparison to handle mixed types
        state.list = state.list.filter(enrollment => String(enrollment.id) !== String(action.payload));
      })
      .addCase(deleteEnrollment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default enrollmentsSlice.reducer;