import { SliceNames } from '@constants/common';
import { SliderValues } from '@enums/ENUM';
import { createSlice } from '@reduxjs/toolkit';
import { defaultGender } from '../../data/DummyDataList';

interface FriendsLookingState {
  selectedGender: string[];
  ageRange: number[];
  ratingRange: number[];
  sliderValue: number;
}

const initialState: FriendsLookingState = {
  selectedGender: [defaultGender],
  ageRange: [],
  ratingRange: [],
  sliderValue: SliderValues.DEFAULT,
};

const friendsLookingFiltersSlice = createSlice({
  name: SliceNames.friendsLookingFilters,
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
} = friendsLookingFiltersSlice.actions;
export default friendsLookingFiltersSlice.reducer;
