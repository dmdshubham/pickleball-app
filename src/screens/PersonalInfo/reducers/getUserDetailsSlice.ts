import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getUserDetailsAPI, loginAPI } from '@apis/Services/authApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { UserDataTypeProps } from '../../../types/common';

interface UserGetUserState {
  userData: UserDataTypeProps | null;
  loading: boolean;
  error: null;
}

const initialState: UserGetUserState = {
  userData: null,
  loading: false,
  error: null,
};

export const getUserDetail = createAsyncThunk(
  `${SliceNames.getUser}/getUserDetail`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserDetailsAPI();
      return response;
    } catch (error) {
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.GET_USER_DETAILS);
    }
  },
);

const getUserDetailsSlice = createSlice({
  name: SliceNames.getUser,
  initialState: initialState,
  reducers: {
    clearUserState: state => {
      state.userData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getUserDetail.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.userData = action.payload;
      })
      .addCase(getUserDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const {clearUserState} = getUserDetailsSlice.actions;
export default getUserDetailsSlice.reducer;
