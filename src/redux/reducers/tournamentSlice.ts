import { getNearByTournamentApi } from '@apis/Services/homeApiService';
import { SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { validateTournamentData } from '../../models/tournamentModel';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

export const getNearByTournament = createAsyncThunk(
  `${SliceNames.tournament}/getNearByTournament`,
  async (params, { rejectWithValue }) => {
    try {
      const { latitude, longitude, distance } = params;
      let response = await getNearByTournamentApi(
        latitude,
        longitude,
        distance,
      );
      response = validateTournamentData(response);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_NEARBY_TOURNAMENTS);
      return rejectWithValue(error);
    }
  },
);

const tournamentSlice = createSlice({
  name: SliceNames.tournament,
  initialState: {
    tournamentData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setTournamentData: (state, action) => {
        state.tournamentData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getNearByTournament.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNearByTournament.fulfilled, (state, action) => {
        state.loading = false;
        state.tournamentData = action.payload;
      })
      .addCase(getNearByTournament.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setTournamentData } = tournamentSlice.actions;
export default tournamentSlice.reducer;