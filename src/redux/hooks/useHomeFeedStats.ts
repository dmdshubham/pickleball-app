import { HomeStateParams } from '@apis/Types';
import { homeFeedStats } from '@redux/reducers/homeFeedStats';
import { AppDispatch } from '@redux/store';
import { useDispatch, useSelector } from 'react-redux';

export const useHomeFeedStats = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, statsData } = useSelector(
    state => state.reducer.statsData,
  );

  const fetchHomeFeedStats = (params: HomeStateParams) => {
    if (params?.lat && params?.long) {
      dispatch(homeFeedStats(params));
    }
  };

  return { loading, error, statsData, fetchHomeFeedStats };
};
