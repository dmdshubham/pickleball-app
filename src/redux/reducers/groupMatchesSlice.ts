import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getGroupGames } from '@apis/Services/groupService';

export const getMatches = createAsyncThunk(
  `${SliceNames.getMatchesByGroupId}/getMatchesByGroupIdSlice`,
  async (params: object, { rejectWithValue }) => {
    try {
      const response = await getGroupGames(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GROUP_MATCHES);
      return rejectWithValue(error);
    }
  },
);

const getMatchesByGroupIdSlice = createSlice({
  name: SliceNames.getMatchesByGroupId,
  initialState: {
    matches: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearMatches: state => {
      state.matches = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getMatches.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMatches.fulfilled, (state, action) => {
        state.loading = false;
        state.matches = action.payload;
      })
      .addCase(getMatches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.matches = null;
      });
  },
});

export const { clearMatches } = getMatchesByGroupIdSlice.actions;
export default getMatchesByGroupIdSlice.reducer;
