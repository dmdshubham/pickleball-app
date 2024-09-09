import { getCourtAPI } from '@apis/Services/favCourtsApiService';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const getCourts = createAsyncThunk('courts/getCourts', async params => {
  const response = await getCourtAPI(params);
  return response;
});

const initialState = {
  courts: [],
  loading: false,
  error: null,
};
const courtsSlice = createSlice({
  name: 'courts',
  initialState,
  reducers: {
    setCourts: (state, action) => {
      state.courts = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getCourts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCourts.fulfilled, (state, action) => {
        state.loading = false;
        state.courts = action.payload;
      })
      .addCase(getCourts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setCourts } = courtsSlice.actions;
export default courtsSlice.reducer;
