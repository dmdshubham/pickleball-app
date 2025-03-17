import { homeFeedStats } from '@redux/reducers/homeFeedStats';
import { useDispatch, useSelector } from 'react-redux';

export const useHomeFeedStats = () => {
  const dispatch = useDispatch();
  const { loading, error, statsData } = useSelector(
    state => state.reducer.statsData,
  );

  const fetchHomeFeedStats = () => {
    dispatch(homeFeedStats());
  };

  return { loading, error, statsData, fetchHomeFeedStats };
};
