import { useDispatch, useSelector } from 'react-redux';
import { getUserRatingsApi, clearUserRatings } from '../reducers/ratingsSlice';

export const useGetUserRatings = () => {
  const dispatch = useDispatch();
  const { userRatings, loading, error } = useSelector(
    state => state?.reducer?.getUserRatingsApi,
  );

  const getUserRatings = () => {
    dispatch(getUserRatingsApi());
  };

  const clearUserRatingsData = () => {
    dispatch(clearUserRatings());
  };

  return { userRatings, loading, error, getUserRatings, clearUserRatingsData };
};
