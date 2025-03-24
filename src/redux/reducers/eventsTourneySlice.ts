import { getEventsTourneyApi } from '@apis/Services/homeApiService';
import { SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  eventTourneyDataFactory,
  eventLeaguesDataFactory,
} from '../../models/tournamentModel';
import { getCurrentPosition } from '@utils/commonUtils';
import { TourneyState } from '@types/common';

export const getEventsTourney = createAsyncThunk(
  `${SliceNames.eventsTourney}/getEventsTourney`,
  async (
    module: 'team_leagues' | 'tournaments' | 'leagues',
    { rejectWithValue },
  ) => {
    try {
      const location = await getCurrentPosition();
      const response = await getEventsTourneyApi({
        lat: location?.latitude,
        long: location?.longitude,
        module: module,
      });
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_EVENTS_TOURNEYS);
      return rejectWithValue(error);
    }
  },
);

const initialState: TourneyState = {
  tourneyList: [],
  leaguesList: [],
  loading: false,
  error: null,
};

const eventsTourneySlice = createSlice({
  name: SliceNames.eventsTourney,
  initialState: initialState,
  reducers: {
    setTourneyList: (state, action) => {
      state.tourneyList = action.payload;
    },
    setLeaguesList: (state, action) => {
      state.leaguesList = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getEventsTourney.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getEventsTourney.fulfilled, (state, action) => {
        state.loading = false;
        if (
          action?.payload?.results?.module_for ===
          'TOURNAMENT_SYSTEM_MODULE_TYPE'
        ) {
          state.tourneyList = eventTourneyDataFactory(
            action?.payload?.results?.module_data ?? [],
          );
        } else {
          state.leaguesList = eventLeaguesDataFactory(
            action?.payload?.results?.module_data ?? [],
          );
        }
      })
      .addCase(getEventsTourney.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload || null;
      });
  },
});

export const { setTourneyList, setLeaguesList } = eventsTourneySlice.actions;
export default eventsTourneySlice.reducer;
