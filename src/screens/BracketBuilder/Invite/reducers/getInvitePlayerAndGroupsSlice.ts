import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getInvitePlayerAndGroupApi } from '@apis/Services/tiersService';

import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getInvitePlayerAndGroup = createAsyncThunk(
  `${SliceNames.getInvitePlayerAndGroup}/getInvitePlayerAndGroup`,
  async (tierId: string, { rejectWithValue }) => {
    try {
      const response = await getInvitePlayerAndGroupApi(tierId);

      return response?.data ?? response;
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
      console.log('📝 setData called');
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
        state.data = action.payload;
      })
      .addCase(getInvitePlayerAndGroup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Something went wrong';
      });
  },
});

export const { setData } = getInvitePlayerAndGroupSlice.actions;
export default getInvitePlayerAndGroupSlice.reducer;
