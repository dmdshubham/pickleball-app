import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { SaveAvailabilityProps } from '../types';
import { saveAvailableTimeAPI } from '@apis/Services/availabilityService';

export const saveAvailableTime = createAsyncThunk(
  `${SliceNames.saveAvailableTime}/saveAvailableTime`,
  async (params: SaveAvailabilityProps) => {
    const response = await saveAvailableTimeAPI(params);
    return response;
  },
);

const saveAvailableTimeSlice = createSlice({
  name: SliceNames.saveAvailableTime,
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    setAvailableData: (state, action) => {
      state.data = action.payload;
    },
    resetAvailableData: (state, action) => {
      state.data = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(saveAvailableTime.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveAvailableTime.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action;
      })
      .addCase(saveAvailableTime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { resetAvailableData } = saveAvailableTimeSlice.actions;

export default saveAvailableTimeSlice.reducer;
