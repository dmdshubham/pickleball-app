import { useDispatch, useSelector } from 'react-redux';
import {
  setSliderValue,
  setSelectedAmenities,
  setSelectedNetlines,
  setSelectedSurfaceFeatures,
  setSelectedCourtType,
  setSelectedNumber,
  setSelectedCourtOrClub,
  setSelectedAccess,
  clearFilters,
} from '../reducers/courtsFilters';
import { AppDispatch, RootState } from '@redux/store';

export const useCourtsFilters = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    sliderValue,
    selectedAmenities,
    selectedNetlines,
    selectedSurfaceFeatures,
    selectedCourtType,
    selectedNumber,
    selectedCourtOrClub,
    selectedAccess,
  } = useSelector((state: RootState) => state.reducer.courtsFilters);

  const clearAllFilters = () => {
    dispatch(clearFilters());
  };

  const updateSliderValue = (value: number) => {
    dispatch(setSliderValue(value));
  };

  const updateSelectedAmenities = (value: number[]) => {
    dispatch(setSelectedAmenities(value));
  };

  const updateSelectedNetlines = (value: number[]) => {
    dispatch(setSelectedNetlines(value));
  };

  const updateSelectedSurfaceFeatures = (value: number[]) => {
    dispatch(setSelectedSurfaceFeatures(value));
  };

  const updateSelectedCourtType = (value: number[]) => {
    dispatch(setSelectedCourtType(value));
  };

  const updateSelectedNumber = (value: number | undefined) => {
    dispatch(setSelectedNumber(value));
  };

  const updateSelectedCourtOrClub = (value: string[]) => {
    dispatch(setSelectedCourtOrClub(value));
  };

  const updateSelectedAccess = (value: string) => {
    dispatch(setSelectedAccess(value));
  };

  return {
    sliderValue,
    selectedAmenities,
    selectedNetlines,
    selectedSurfaceFeatures,
    selectedCourtType,
    selectedNumber,
    selectedCourtOrClub,
    selectedAccess,
    dispatch,
    clearAllFilters,
    updateSliderValue,
    updateSelectedAmenities,
    updateSelectedNetlines,
    updateSelectedSurfaceFeatures,
    updateSelectedCourtType,
    updateSelectedNumber,
    updateSelectedCourtOrClub,
    updateSelectedAccess,
  };
};
