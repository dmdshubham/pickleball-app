import { SliceNames } from '@constants/common';
import { SliderValues } from '@enums/ENUM';
import { createSlice } from '@reduxjs/toolkit';

interface GameState {
  selectedGameTypes: number[];
  ageRange: number[];
  ratingRange: number[];
  sliderValue: number;
  isDuprCountMatches: boolean;
}

const initialState: GameState = {
  selectedGameTypes: [],
  ageRange: [],
  ratingRange: [],
  sliderValue: SliderValues.DEFAULT,
  isDuprCountMatches: false,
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
      state.isDuprCountMatches = false;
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
    setIsDuprCountMatches: (state, action) => {
      state.isDuprCountMatches = action?.payload;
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
  setIsDuprCountMatches,
  setSliderValue,
  clearFilters,
} = gameFiltersSlice.actions;
export default gameFiltersSlice.reducer;
