import { useDispatch, useSelector } from 'react-redux';
import { lookupRatings } from '../reducers/lookupRatingsSlice';

export const useLookupRatings = () => {
  const dispatch = useDispatch();
  const { state: lookUpRatings } = useSelector(
    state => state.reducer.lookupRatingsSlice,
  );

  const getRatings = () => {
    dispatch(lookupRatings());
  };

  return { lookUpRatings, getRatings };
};
