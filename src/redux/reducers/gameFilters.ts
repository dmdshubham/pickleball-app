import { SliceNames } from '@constants/common';
import { SliderValues } from '@enums/ENUM';
import { createSlice } from '@reduxjs/toolkit';

interface GameState {
  selectedGameTypes: number[];
  ageRange: number[];
  ratingRange: number[];
  sliderValue: number;
  duprCountMatchesValue: string;
}

const initialState: GameState = {
  selectedGameTypes: [],
  ageRange: [],
  ratingRange: [],
  sliderValue: SliderValues.DEFAULT,
  duprCountMatchesValue: "all",
};

const gameFiltersSlice = createSlice({
  name: SliceNames.gameFilters,
  initialState,
  reducers: {
    clearFilters: state => {
      state.selectedGameTypes = [];
      state.ageRange = [];
      state.ratingRange = [];
      state.sliderValue = SliderValues.DEFAULT;
      state.duprCountMatchesValue = 'all';
    },
    // Reducers to update the state
    setSelectedGameTypes: (state, action) => {
      state.selectedGameTypes = action?.payload;
    },
    setAgeRange: (state, action) => {
      state.ageRange = action?.payload;
    },
    setRatingRange: (state, action) => {
      state.ratingRange = action?.payload;
    },
    setDuprCountMatchesValue: (state, action) => {
      state.duprCountMatchesValue = action?.payload;
    },
    setSliderValue: (state, action) => {
      state.sliderValue = action?.payload;
    },
  },
});

export const {
  setSelectedGameTypes,
  setAgeRange,
  setRatingRange,
  setDuprCountMatchesValue,
  setSliderValue,
  clearFilters,
} = gameFiltersSlice.actions;
export default gameFiltersSlice.reducer;
