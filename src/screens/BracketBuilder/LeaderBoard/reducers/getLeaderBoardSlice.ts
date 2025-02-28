import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { leaderBoardDataTypeProps } from '../../../types/common';
import { leaderBoardApi } from '@apis/Services/leaderBoardApiService';

interface UserGetUserState {
  leaderBoardData: leaderBoardDataTypeProps | null;
  loading: boolean;
  error: null;
}

const initialState: UserGetUserState = {
  leaderBoardData: null,
  loading: false,
  error: null,
};

export const getLeaderBoardData = createAsyncThunk(
  `${SliceNames.getLeaderBoard}/getLeaderBoardData`,
  async (gameDayId: string, { rejectWithValue }) => {
    try {
      const response = await leaderBoardApi(gameDayId);
      return response;
    } catch (error) {
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.GET_LEADER_BOARD);
    }
  },
);

const getLeaderBoardDataSlice = createSlice({
  name: SliceNames.getLeaderBoard,
  initialState: initialState,
  reducers: {
    clearleaderBoardData: state => {
      state.leaderBoardData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getLeaderBoardData.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLeaderBoardData.fulfilled, (state, action) => {
        state.loading = false;
        state.leaderBoardData = action.payload;
      })
      .addCase(getLeaderBoardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { clearleaderBoardData } = getLeaderBoardDataSlice.actions;
export default getLeaderBoardDataSlice.reducer;
