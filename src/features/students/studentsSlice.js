import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async () => {
    const response = await fetch('http://localhost:4000/students');
    if (!response.ok) {
      throw new Error('Failed to fetch students');
    }
    return response.json();
  }
);

export const addStudent = createAsyncThunk(
  'students/addStudent',
  async (studentData) => {
    const response = await fetch('http://localhost:4000/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    });
    if (!response.ok) {
      throw new Error('Failed to add student');
    }
    return response.json();
  }
);

export const editStudent = createAsyncThunk(
  'students/editStudent',
  async ({ id, ...studentData }) => {
    const response = await fetch(`http://localhost:4000/students/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    });
    if (!response.ok) {
      throw new Error('Failed to edit student');
    }
    return response.json();
  }
);

export const deleteStudent = createAsyncThunk(
  'students/deleteStudent',
  async (id) => {
    console.log('Deleting student with ID:', id);
    const response = await fetch(`http://localhost:4000/students/${id}`, {
      method: 'DELETE',
    });
    console.log('Delete response status:', response.status);
    if (!response.ok) {
      throw new Error('Failed to delete student');
    }
    return id;
  }
);

const studentsSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch students
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Add student
      .addCase(addStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })
      .addCase(addStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Edit student
      .addCase(editStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editStudent.fulfilled, (state, action) => {
        state.loading = false;
        // Convert both IDs to strings for comparison to handle mixed types
        const index = state.list.findIndex(student => String(student.id) === String(action.payload.id));
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(editStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Delete student
      .addCase(deleteStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.loading = false;
        // Convert both IDs to strings for comparison to handle mixed types
        state.list = state.list.filter(student => String(student.id) !== String(action.payload));
      })
      .addCase(deleteStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default studentsSlice.reducer;