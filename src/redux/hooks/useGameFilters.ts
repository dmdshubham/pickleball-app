import { useDispatch, useSelector } from 'react-redux';
import {
  setSelectedGameTypes,
  setAgeRange,
  setRatingRange,
  setDuprCountMatchesValue,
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
    duprCountMatchesValue,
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

  const updateDuprCountMatchesValue = (value: string) => {
    dispatch(setDuprCountMatchesValue(value));
  };

  const updateSliderValue = (value: number) => {
    dispatch(setSliderValue(value));
  };

  return {
    selectedGameTypes,
    ageRange,
    ratingRange,
    sliderValue,
    duprCountMatchesValue,
    dispatch,
    clearAllFilters,
    updateSelectedGameTypes,
    updateAgeRange,
    updateRatingRange,
    updateDuprCountMatchesValue,
    updateSliderValue,
  };
};
