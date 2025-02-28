import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { gameCompleteTypeProps } from '../../../types/common';
import {
  gameCompleteApi,
  patchGameComplete,
} from '@apis/Services/leaderBoardApiService';

interface UserGetUserState {
  gameComplete: gameCompleteTypeProps | null;
  loading: boolean;
  error: null;
}

const initialState: UserGetUserState = {
  gameComplete: null,
  loading: false,
  error: null,
};

export const patchGameCompleteCall = createAsyncThunk(
  `${SliceNames.patchGameComplete}/patchGameCompleteCall`,
  async (gameDayId: string, { rejectWithValue }) => {
    try {
      const response = await gameCompleteApi(gameDayId);
      return response;
    } catch (error) {
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.GET_LEADER_BOARD);
    }
  },
);

const patchGameCompleteCallSlice = createSlice({
  name: SliceNames.patchGameComplete,
  initialState: initialState,
  reducers: {
    cleargameComplete: state => {
      state.gameComplete = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(patchGameCompleteCall.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(patchGameCompleteCall.fulfilled, (state, action) => {
        state.loading = false;
        state.gameComplete = action.payload;
      })
      .addCase(patchGameCompleteCall.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { cleargameComplete } = patchGameCompleteCallSlice.actions;
export default patchGameCompleteCallSlice.reducer;
