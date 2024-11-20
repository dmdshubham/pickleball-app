import { updateUserDetailsAPI } from '@apis/Services/authApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { UpdateUserDetailsApiPropType } from '../types';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

export const updateUserDetail = createAsyncThunk(
  `${SliceNames.updateUser}/updateUserDetail`,
  async (params: UpdateUserDetailsApiPropType, { rejectWithValue }) => {
    try {
      const response = await updateUserDetailsAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPDATE_USER_DETAILS)
      return rejectWithValue(error);
    }
  },
);

const updateUserDetailsSlice = createSlice({
  name: SliceNames.updateUser,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUserState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(updateUserDetail.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(updateUserDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {clearUserState} = updateUserDetailsSlice.actions;
export default updateUserDetailsSlice.reducer;
