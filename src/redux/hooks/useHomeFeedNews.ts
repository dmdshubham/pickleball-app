import { useDispatch, useSelector } from 'react-redux';
import {
  homeFeedNews,
  setNewsData,
  resetNewsData,
} from '@redux/reducers/newsSlice';
import { HomeFeedNewsParams } from '@apis/Types';
import { AppDispatch } from '@redux/store';

export const useHomeFeedNews = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { newsData, loading, currentPage, onEndReached, error } = useSelector(
    state => state.reducer.homeNews,
  );
  const fetchHomeFeedNews = (params: HomeFeedNewsParams) => {
    dispatch(homeFeedNews(params));
  };

  const updateNewsData = (list: any[]) => {
    dispatch(setNewsData(list));
  };

  const clearNewsData = () => {
    dispatch(resetNewsData());
  };

  return {
    loading,
    error,
    newsData,
    currentPage,
    onEndReached,
    fetchHomeFeedNews,
    updateNewsData,
    clearNewsData,
  };
};
