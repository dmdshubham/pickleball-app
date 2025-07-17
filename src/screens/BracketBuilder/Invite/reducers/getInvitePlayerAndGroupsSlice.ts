import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getInvitePlayerAndGroupApi } from '@apis/Services/tiersService';

import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const getInvitePlayerAndGroup = createAsyncThunk(
  `${SliceNames.getInvitePlayerAndGroup}/getInvitePlayerAndGroup`,
  async (tierId: string, { rejectWithValue }) => {
    try {
      const response = await getInvitePlayerAndGroupApi(tierId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const getInvitePlayerAndGroupSlice = createSlice({
  name: SliceNames.getInvitePlayerAndGroup,
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    setData: (state, action) => {
      state.data = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getInvitePlayerAndGroup.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getInvitePlayerAndGroup.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.current_page > Length.length1) {
          let updatedDeals = [
            ...state?.data?.results,
            ...action.payload.results,
          ];
          state.data = { ...action.payload, results: updatedDeals };
        } else {
          state.data = { ...action.payload };
        }
      })
      .addCase(getInvitePlayerAndGroup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setData } = getInvitePlayerAndGroupSlice.actions;
export default getInvitePlayerAndGroupSlice.reducer;
