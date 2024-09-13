import { useDispatch, useSelector } from 'react-redux';
import { homeFeedNews } from '@redux/reducers/newsSlice';

export const useHomeFeedNews = () => {
  const dispatch = useDispatch();
  const { loading, error, newsData } = useSelector(
    state => state.reducer.homeNews,
  );
  const fetchHomeFeedNews = () => {
    dispatch(homeFeedNews());
  };

  return { loading, error, newsData, fetchHomeFeedNews };
};
