import { useDispatch, useSelector } from 'react-redux';
import { getUserRatingsApi } from '../reducers/ratingsSlice';

export const useGetUserRatings = () => {
  const dispatch = useDispatch();
  const { userRatings, loading, error } = useSelector(
    state => state?.reducer?.getUserRatingsApi,
  );

  const getUserRatings = () => {
    dispatch(getUserRatingsApi());
  };

  return { userRatings, loading, error, getUserRatings };
};
