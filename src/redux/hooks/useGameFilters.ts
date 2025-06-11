import { useDispatch, useSelector } from 'react-redux';
import {
  setSelectedGameTypes,
  setAgeRange,
  setRatingRange,
  setIsDuprCountMatches,
  setSliderValue,
  clearFilters,
} from '../reducers/gameFilters';
import { AppDispatch, RootState } from '@redux/store';

export const useGameFilters = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    selectedGameTypes,
    ageRange,
    ratingRange,
    sliderValue,
    isDuprCountMatches,
  } = useSelector((state: RootState) => state.reducer.gameFilters);

  const clearAllFilters = () => {
    dispatch(clearFilters());
  };

  const updateSelectedGameTypes = (value: number[]) => {
    dispatch(setSelectedGameTypes(value));
  };

  const updateAgeRange = (value: number[]) => {
    dispatch(setAgeRange(value));
  };

  const updateRatingRange = (value: number[]) => {
    dispatch(setRatingRange(value));
  };

  const updateIsDuprCountMatches = (value: boolean) => {
    dispatch(setIsDuprCountMatches(value));
  };

  const updateSliderValue = (value: number) => {
    dispatch(setSliderValue(value));
  };

  return {
    selectedGameTypes,
    ageRange,
    ratingRange,
    sliderValue,
    isDuprCountMatches,
    dispatch,
    clearAllFilters,
    updateSelectedGameTypes,
    updateAgeRange,
    updateRatingRange,
    updateIsDuprCountMatches,
    updateSliderValue,
  };
};
