import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CalendarDateEvents } from '../../types/common';
import { calendarGameData } from '../../data/calendarGame';
import { SliceNames } from '@constants/common';
import { getCalendarEvents } from '@apis/Services/gameService';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

interface CalendarGameState {
  CalenderEventGameInfo: CalendarDateEvents[];
  loading: boolean;
}

const initialState: CalendarGameState = {
  CalenderEventGameInfo: calendarGameData,
  loading: false,
};

export const fetchCalendarEvents = createAsyncThunk(
  `${SliceNames.calendarGame}/fetchCalendarEvents`,
  async (
    options: {
      from_date: string;
      to_date: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await getCalendarEvents(options.from_date, options.to_date);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_CALENDAR_GAME_EVENTS);
      return rejectWithValue(error);
    }
  },
);

const calendarGameSlice = createSlice({
  name: SliceNames.calendarGame,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCalendarEvents.pending, state => {})
      .addCase(fetchCalendarEvents.fulfilled, (state, action) => {
        state.CalenderEventGameInfo = action.payload;
      })
      .addCase(fetchCalendarEvents.rejected, state => {});
  },
});

export default calendarGameSlice.reducer;
