import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { gameInfoApi, getGameInfoApi } from '@apis/Services/gameInfoApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getGameInfo = createAsyncThunk(
  `${SliceNames.getGameInfo}/getGameInfo`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getGameInfoApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GAME_INFO);
      return rejectWithValue(error);
    }
  },
);

const getGameInfoSlice = createSlice({
  name: SliceNames.getGameInfo,
  initialState: {
    getGameInfoData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setgetGameInfoData: (state, action) => {
      state.getGameInfoData = action.payload;
    },
    resetGameInfoData: state => {
      state.getGameInfoData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getGameInfo.pending, state => {
        state.loading = true;
        state.error = null;
        state.getGameInfoData = null;
      })
      .addCase(getGameInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.getGameInfoData = action.payload;
      })
      .addCase(getGameInfo.rejected, (state, action) => {
        state.loading = false;
        getGameInfoSlice.error = action.error.message;
        state.getGameInfoData = null;
      });
  },
});

export const { resetGameInfoData } = getGameInfoSlice.actions;
export default getGameInfoSlice.reducer;
