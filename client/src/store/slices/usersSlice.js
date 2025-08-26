import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../lib/api';

const initialState = { items: [], loading: false, error: null };

export const fetchUsers = createAsyncThunk('users/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/api/users');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load users');
  }
});

export const changeUserRole = createAsyncThunk(
  'users/changeRole',
  async ({ id, role }, { rejectWithValue }) => {
    try {
      const { data } = await api.patch(`/api/users/${id}/role`, { role });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to change role');
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(changeUserRole.fulfilled, (state, action) => {
        const idx = state.items.findIndex(
          (u) => u.id === action.payload.id || u.id === action.payload._id
        );
        if (idx >= 0) state.items[idx] = action.payload;
      });
  },
});

export default usersSlice.reducer;
