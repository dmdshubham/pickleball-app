import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getNearByGameApi } from '@apis/Services/nearByGameService';
import { NearByGameParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const nearByGame = createAsyncThunk(
  `${SliceNames.nearByGame}/nearByGame`,
  async (params: NearByGameParams, { rejectWithValue }) => {
    try {
      const response = await getNearByGameApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.ADD_FAVORITE_COURT_LOCATION);
      return rejectWithValue(error);
    }
  },
);

const nearByGameSlice = createSlice({
  name: SliceNames.nearByGame,
  initialState: {
    data: [],
    loading: false,
    isLoadingMore: false,
    error: null,
    page: 1,
    hasMore: true,
  },
  reducers: {
    clearNearByGameState: state => {
      return {
        data: [],
        loading: false,
        isLoadingMore: false,
        error: null,
        page: 1,
        hasMore: true,
      };
    },
    resetDataForNewSearch: state => {
      state.data = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(nearByGame.pending, (state, action) => {
        const { page = 1 } = action.meta.arg || {};
        if (page === 1) {
          state.loading = true;
          state.error = null;
          // Clear existing data when starting fresh search
          state.data = [];
          state.page = 1;
          state.hasMore = true;
        } else {
          state.isLoadingMore = true;
        }
      })
      .addCase(nearByGame.fulfilled, (state, action) => {
        const { page = 1 } = action.meta.arg || {};
        const payload = action.payload || {};
        const newData = payload.data || [];
        const totalPages = payload.total_pages || 1;

        state.loading = false;
        state.isLoadingMore = false;

        if (page === 1) {
          state.data = [];  
          state.data = newData;
        } else {
          state.data = [...state.data, ...newData];
        }
        state.page = page;
        state.hasMore = totalPages > page;
        state.error = null;
      })

      .addCase(nearByGame.rejected, (state, action) => {
        state.loading = false;
        state.isLoadingMore = false;
        state.error = action.payload || 'nearByGame failed';
      });
  },
});

export const { clearNearByGameState, resetDataForNewSearch } = nearByGameSlice.actions;
export default nearByGameSlice.reducer;
