import { useDispatch, useSelector } from 'react-redux';
import {
  setSelectedGender,
  setAgeRange,
  setRatingRange,
  setSliderValue,
  clearFilters,
} from '../reducers/findFriendsFilters';
import { AppDispatch, RootState } from '@redux/store';

export const useFindFriendsFilters = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedGender, ageRange, ratingRange, sliderValue } = useSelector(
    (state: RootState) => state.reducer.findFriendsFilters,
  );

  const clearAllFilters = () => {
    dispatch(clearFilters());
  };

  const updateSelectedGender = (value: string[]) => {
    dispatch(setSelectedGender(value));
  };

  const updateAgeRange = (value: number[]) => {
    dispatch(setAgeRange(value));
  };

  const updateRatingRange = (value: number[]) => {
    dispatch(setRatingRange(value));
  };

  const updateSliderValue = (value: number) => {
    dispatch(setSliderValue(value));
  };

  return {
    selectedGender,
    ageRange,
    ratingRange,
    sliderValue,
    dispatch,
    clearAllFilters,
    updateSelectedGender,
    updateAgeRange,
    updateRatingRange,
    updateSliderValue,
  };
};
