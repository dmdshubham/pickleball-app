import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  getPaddlesApi,
  getUserRecentPaddle,
} from '@apis/Services/paddleApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getUserPaddles = createAsyncThunk(
  `${SliceNames.getPaddle}/fetchUserPaddle`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPaddlesApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_USER_PADDLES);
      return rejectWithValue(error);
    }
  },
);

export const getNewsPaddle = createAsyncThunk(
  `${SliceNames.getPaddle}/fetchNewsPaddle`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserRecentPaddle();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_RECENT_PADDLES);
      return rejectWithValue(error);
    }
  },
);

const paddleSlice = createSlice({
  name: SliceNames.getPaddle,
  initialState: {
    paddleData: null,
    loading: false,
    error: null,
    newsPaddle: null,
  },
  reducers: {
    setPaddleData: (state, action) => {
      state.paddleData = action.payload;
    },
    setNewsPaddle: (state, action) => {
      state.newsPaddle = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getUserPaddles.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserPaddles.fulfilled, (state, action) => {
        state.loading = false;
        paddleSlice.caseReducers.setPaddleData(state, action);
      })
      .addCase(getUserPaddles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getNewsPaddle.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNewsPaddle.fulfilled, (state, action) => {
        state.loading = false;
        paddleSlice.caseReducers.setNewsPaddle(state, action);
      })
      .addCase(getNewsPaddle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setPaddleData, setNewsPaddle } = paddleSlice.actions;
export default paddleSlice.reducer;
