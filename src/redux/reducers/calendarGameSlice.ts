import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CalendarDateEvents } from '../../types/common';
import CalendarGameJson from '../../data/calendarGame.json';
import { SliceNames } from '@constants/common';

interface CalendarGameState {
  CalenderEventGameInfo: CalendarDateEvents;
  loading: boolean;
}

const initialState: CalendarGameState = {
  CalenderEventGameInfo: CalendarGameJson,
  loading: false,
};

const calendarGameSlice = createSlice({
  name: SliceNames.calendarGame,
  initialState,
  reducers: {},
});

export default calendarGameSlice.reducer;
