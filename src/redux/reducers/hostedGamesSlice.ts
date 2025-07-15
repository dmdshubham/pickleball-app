import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getHostedGameList } from '@apis/Services/hostedGamesService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const getHostedGamesList = createAsyncThunk(
  `${SliceNames.hostedGamesList}/getHostedGamesList`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getHostedGameList();
      return response;
    } catch (error) {
      // sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const hostedGamesSlice = createSlice({
  name: SliceNames.hostedGamesList,
  initialState: {
    hostedGamesList: null,
    loading: false,
    error: null,
  },
  reducers: {
    sethostedGamesList: (state, action) => {
      state.hostedGamesList = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getHostedGamesList.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHostedGamesList.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.current_page > Length.length1) {
          let updatedtierListSlice = [
            ...state?.hostedGamesList?.data,
            ...action.payload.data,
          ];
          state.hostedGamesList = {
            ...action.payload,
            results: updatedtierListSlice,
          };
        } else {
          state.hostedGamesList = { ...action.payload };
        }
      })
      .addCase(getHostedGamesList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { sethostedGamesList } = hostedGamesSlice.actions;
export default hostedGamesSlice.reducer;
