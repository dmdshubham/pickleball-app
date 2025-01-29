import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPickupUpcomingGameApi, getUpcomingGameApi } from '@apis/Services/homeApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { UpcomingGameParams } from '../hooks/useUpcomingGame';
import { Game } from '@types/common';
interface UpcomingGameState {
  upcomingGameData: Game | null;
  pickupUpcomingGameData: Game | null;
  loading: boolean;
  error: null;
}

const initialState: UpcomingGameState = {
  upcomingGameData: null,
  pickupUpcomingGameData: null,
  loading: false,
  error: null,
};

// Async thunk for handling user login
export const getUpcomingGame = createAsyncThunk(
  `${SliceNames.upcomingGame}/getUpcomingGame`,
  async (params: UpcomingGameParams, { rejectWithValue }) => {
    try {
      const response = await getUpcomingGameApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);
export const getPickupUpcomingGame = createAsyncThunk(
  `${SliceNames.upcomingGame}/getPickupUpcomingGame`,
  async (params: UpcomingGameParams, { rejectWithValue }) => {
    try {
      const response = await getPickupUpcomingGameApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const upcomingGameSlice = createSlice({
  name: SliceNames.upcomingGame,
  initialState: initialState,
  reducers: {
    setUpcomingGameData: (state, action) => {
      state.upcomingGameData = action.payload;
    },
    setPickupUpcomingGameData: (state, action) => {
      state.pickupUpcomingGameData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getUpcomingGame.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUpcomingGame.fulfilled, (state, action) => {
        state.loading = false;
        upcomingGameSlice.caseReducers.setUpcomingGameData(state, action);
      })
      .addCase(getUpcomingGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    builder
      .addCase(getPickupUpcomingGame.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPickupUpcomingGame.fulfilled, (state, action) => {
        state.loading = false;
        upcomingGameSlice.caseReducers.setPickupUpcomingGameData(state, action);
      })
      .addCase(getPickupUpcomingGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
  
});

export const { setUpcomingGameData,setPickupUpcomingGameData } = upcomingGameSlice.actions;
export default upcomingGameSlice.reducer;
