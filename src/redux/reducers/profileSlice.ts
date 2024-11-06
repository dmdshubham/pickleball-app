import { UpdateProfileImageEndpointParams } from '@apis/Types';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { updateProfileImageApi } from '@apis/Services/profileApiService';
import { SliceNames } from '@constants/common';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

// Async thunk for handling user login
export const userProfilePic = createAsyncThunk(
  `${SliceNames.profileImage}/userProfilePic`,
  async (params: UpdateProfileImageEndpointParams, { rejectWithValue }) => {
    try {
      const response = await updateProfileImageApi(params);
      return response; // Adjust according to your API response structure
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPLOAD_PROFILE_IMAGE);
      return rejectWithValue(error);
    }
  },
);

const profileSlice = createSlice({
  name: SliceNames.profileImage,
  initialState: {
    profilePicData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setProfileImageData: (state, action) => {
      state.profilePicData = action.payload;
    },
    resetProfileImageData: state => {
      state.profilePicData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(userProfilePic.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userProfilePic.fulfilled, (state, action) => {
        state.loading = false;
        profileSlice.caseReducers.setProfileImageData(state, action);
      })
      .addCase(userProfilePic.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { resetProfileImageData } = profileSlice.actions;
export default profileSlice.reducer;
