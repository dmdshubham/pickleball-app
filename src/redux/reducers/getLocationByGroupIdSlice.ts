import { getLocationsByGroupId } from '@apis/Services/groupService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { validateDataLocations } from '../../models/groupLocationsModel';

export const getLocations = createAsyncThunk(
  `${SliceNames.getLocationsByGroupId}/getLocationsByGroupIdSlice`,
  async (params: object, { rejectWithValue }) => {
    try {
      let response = await getLocationsByGroupId(params);
      response = validateDataLocations(response);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GROUP_LOCATIONS);
      return rejectWithValue(error);
    }
  },
);

const getLocationsByGroupIdSlice = createSlice({
  name: SliceNames.getLocationsByGroupId,
  initialState: {
    locations: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearLocations: state => {
      state.locations = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getLocations.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLocations.fulfilled, (state, action) => {
        state.loading = false;
        state.locations = action.payload;
      })
      .addCase(getLocations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.locations = null;
      });
  },
});

export const { clearLocations } = getLocationsByGroupIdSlice.actions;
export default getLocationsByGroupIdSlice.reducer;
