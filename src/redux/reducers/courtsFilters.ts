import { SliceNames } from '@constants/common';
import { SliderValues } from '@enums/ENUM';
import { createSlice } from '@reduxjs/toolkit';

interface CourtState {
  sliderValue: number;
  selectedAmenities: number[];
  selectedNetlines: number[];
  selectedSurfaceFeatures: number[];
  selectedCourtType: number[];
  selectedNumber: number | undefined;
  selectedCourtOrClub: string[];
  selectedAccess: string;
}

const initialState: CourtState = {
  sliderValue: SliderValues.DEFAULT,
  selectedAmenities: [],
  selectedNetlines: [],
  selectedSurfaceFeatures: [],
  selectedCourtType: [],
  selectedNumber: undefined,
  selectedCourtOrClub: ['club', 'court'],
  selectedAccess: '',
};

const courtsFiltersSlice = createSlice({
  name: SliceNames.courtsFilters,
  initialState,
  reducers: {
    clearFilters: state => {
      state.sliderValue = SliderValues.DEFAULT;
      state.selectedAmenities = [];
      state.selectedNetlines = [];
      state.selectedSurfaceFeatures = [];
      state.selectedCourtType = [];
      state.selectedNumber = undefined;
      state.selectedCourtOrClub = ['club', 'court'];
      state.selectedAccess = '';
    },
    // Reducers to update the state
    setSliderValue: (state, action) => {
      state.sliderValue = action?.payload;
    },
    setSelectedAmenities: (state, action) => {
      state.selectedAmenities = action?.payload;
    },
    setSelectedNetlines: (state, action) => {
      state.selectedNetlines = action?.payload;
    },
    setSelectedCourtType: (state, action) => {
      state.selectedCourtType = action?.payload;
    },
    setSelectedSurfaceFeatures: (state, action) => {
      state.selectedSurfaceFeatures = action?.payload;
    },
    setSelectedNumber: (state, action) => {
      state.selectedNumber = action?.payload;
    },
    setSelectedCourtOrClub: (state, action) => {
      state.selectedCourtOrClub = action?.payload;
    },
    setSelectedAccess: (state, action) => {
      state.selectedAccess = action?.payload;
    },
  },
});

export const {
  setSliderValue,
  setSelectedAmenities,
  setSelectedNetlines,
  setSelectedCourtType,
  setSelectedSurfaceFeatures,
  setSelectedNumber,
  setSelectedCourtOrClub,
  setSelectedAccess,
  clearFilters,
} = courtsFiltersSlice.actions;
export default courtsFiltersSlice.reducer;
