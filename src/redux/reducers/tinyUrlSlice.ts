import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { SliceNames } from '@constants/common';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getTinyUrlAPI } from '@apis/Services/tinyUrlApiService';
import { TinyUrlApiParams } from '@apis/Types';

interface TinyUrlInitialStateProps {
  shareUrl: null | string; 
  loading: boolean;
  error: null | string;
}

const TinyUrlInitialState: TinyUrlInitialStateProps = {
  shareUrl: '',
  loading: false,
  error: null,
};

export const getTinyUrl = createAsyncThunk(
  `${SliceNames.tinyUrl}/getTinyUrl`,
  async (param: TinyUrlApiParams, { rejectWithValue }) => {
    try {
      const response = await getTinyUrlAPI(param);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_USER_STATUS);
      return rejectWithValue(error);
    }
  },
);


const tinyUrlSlice = createSlice({
  name: SliceNames.tinyUrl,
  initialState: TinyUrlInitialState,
  reducers: {
    clearShareUrl: (state) => {
        state.shareUrl = null;
      },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTinyUrl.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.shareUrl = null;
      })
      .addCase(getTinyUrl.fulfilled, (state, action) => {
        state.loading = false;
        state.shareUrl = action.payload?.url;
      })
      .addCase(getTinyUrl.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
  
});

export const { clearShareUrl } = tinyUrlSlice.actions;
export default tinyUrlSlice.reducer;
