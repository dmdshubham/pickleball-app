import { favCourtAPI } from '@apis/Services/authApiService';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const favCourtLocation = createAsyncThunk(
  'favCourt/favCourtLocation',
  async params => {
    const response = await favCourtAPI(params);
    return response;
  },
);

const favCourtLocationSlice = createSlice({
  name: 'favCourt',
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearfavCourtState: state => {
      state.data = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(favCourtLocation.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(favCourtLocation.fulfilled, (state, action) => {
        state.loading = false;
        console.log('action', action);

        state.data = { favCourtUpdate: true };
      })
      .addCase(favCourtLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'favCourt failed';
      });
  },
});

export const { clearfavCourtState } = favCourtLocationSlice.actions;
export default favCourtLocationSlice.reducer;
