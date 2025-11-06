import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { patchHandleRequestApi } from '@apis/Services/userProfileService';

export const handleRequest = createAsyncThunk(
  `${SliceNames.handleRequest}/handleRequest`,
  async (params, { rejectWithValue }) => {
    try {
      const response = await patchHandleRequestApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const handleRequestSlice = createSlice({
  name: SliceNames.handleRequest,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearhandleRequestState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(handleRequest.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(handleRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: action?.meta?.arg?.approve };
      })
      .addCase(handleRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearhandleRequestState } = handleRequestSlice.actions;
export default handleRequestSlice.reducer;
