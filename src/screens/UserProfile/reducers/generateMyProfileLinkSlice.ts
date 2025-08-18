import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { generateMyProfileLinkAPI } from '@apis/Services/manualInviteService';

export const generateMyProfileLink = createAsyncThunk(
  `${SliceNames.generateMyProfileLink}/GererateMyProfileLink`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await generateMyProfileLinkAPI();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const generateMyProfileLinkSlice = createSlice({
  name: SliceNames.generateMyProfileLink,
  initialState: {
    shareProfileUrl: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearProfileLink: state => {
      state.shareProfileUrl = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(generateMyProfileLink.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateMyProfileLink.fulfilled, (state, action) => {
        state.loading = false;
        state.shareProfileUrl = action.payload?.url;
      })
      .addCase(generateMyProfileLink.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearProfileLink } = generateMyProfileLinkSlice.actions;
export default generateMyProfileLinkSlice.reducer;
