import { useDispatch, useSelector } from 'react-redux';
import { homeFeedDeals } from '@redux/reducers/dealsSlice';

export const useHomeFeedDeals = () => {
  const dispatch = useDispatch();
  const { loading, error, dealsData } = useSelector(
    state => state.reducer.homeDeals,
  );
  const fetchHomeFeedDeals = (pageNum: number) => {
    dispatch(homeFeedDeals(pageNum));
  };

  return { loading, error, dealsData, fetchHomeFeedDeals };
};
