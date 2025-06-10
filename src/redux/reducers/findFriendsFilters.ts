import { SliceNames } from '@constants/common';
import { SliderValues } from '@enums/ENUM';
import { createSlice } from '@reduxjs/toolkit';
import { defaultGender } from '../../data/DummyDataList';

interface FindFriendsState {
  selectedGender: string[];
  ageRange: number[];
  ratingRange: number[];
  sliderValue: number;
}

const initialState: FindFriendsState = {
  selectedGender: [defaultGender],
  ageRange: [],
  ratingRange: [],
  sliderValue: SliderValues.DEFAULT,
};

const findFriendsFiltersSlice = createSlice({
  name: SliceNames.findFriendsFilters,
  initialState,
  reducers: {
    clearFilters: state => {
      state.selectedGender = [defaultGender];
      state.ageRange = [];
      state.ratingRange = [];
      state.sliderValue = SliderValues.DEFAULT;
    },
    // Reducers to update the state
    setSelectedGender: (state, action) => {
      state.selectedGender = action?.payload;
    },
    setAgeRange: (state, action) => {
      state.ageRange = action?.payload;
    },
    setRatingRange: (state, action) => {
      state.ratingRange = action?.payload;
    },
    setSliderValue: (state, action) => {
      state.sliderValue = action?.payload;
    },
  },
});

export const {
  setSelectedGender,
  setAgeRange,
  setRatingRange,
  setSliderValue,
  clearFilters,
} = findFriendsFiltersSlice.actions;
export default findFriendsFiltersSlice.reducer;
