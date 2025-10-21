import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Try to load persisted auth
const savedToken = localStorage.getItem('token');
const savedUser = localStorage.getItem('user');

const initialState = {
  token: savedToken || null,
  user: savedUser ? JSON.parse(savedUser) : null,
  loading: false,
  error: null,
};

// login thunk — with JSON server we validate against /me and create a fake token
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await fetch('http://localhost:4000/me');
      if (!res.ok) throw new Error('Auth server unreachable');
      const me = await res.json();

      // Simple demo validation: email must match /me.email
      if (!email || email !== me.email) {
        return rejectWithValue('Invalid email or password');
      }

      // create a demo token (replace with real server token in production)
      const token = 'fake-jwt-token-' + Date.now();

      return { token, user: me };
    } catch (err) {
      return rejectWithValue(err.message || 'Login failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // synchronous logout
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
    // optional: setAuth if you need to programmatically set token/user
    setAuth(state, action) {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      if (token) localStorage.setItem('token', token);
      if (user) localStorage.setItem('user', JSON.stringify(user));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { logout, setAuth } = authSlice.actions;
export default authSlice.reducer;