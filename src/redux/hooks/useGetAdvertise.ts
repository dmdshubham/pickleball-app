import { getAdvertise } from '@redux/reducers/getAdvertiseSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useGetAdvertise = () => {
  const dispatch = useDispatch();
  const { advertiseData, homeFeedAds, newsFeedAds, loading, error } = useSelector(
    state => state.reducer.getAdvertise,
  );

  const getAd = (zoneId: number) => {
    dispatch(getAdvertise(zoneId));
    
  };
  return { getAd, advertiseData, homeFeedAds, newsFeedAds, loading };
};
