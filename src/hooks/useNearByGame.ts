import { useDispatch, useSelector } from 'react-redux';
import {
  clearNearByGameState,
  nearByGame,
  resetDataForNewSearch,
} from '@redux/reducers/nearByGameSlice';
import { NearByGameParams } from '@apis/Types';

export const useNearByGame = () => {
  const dispatch = useDispatch();
  const { data, loading, error, isLoadingMore, page, hasMore } = useSelector(
    state => state?.reducer?.nearByGameSlice,
  );

  const getNearByGame = (params: NearByGameParams) => {
    dispatch(nearByGame(params));
  };
  const clearData = () => {
    dispatch(clearNearByGameState());
  };

  const resetData = () => {
    dispatch(resetDataForNewSearch());
  };
  return {
    getNearByGame,
    data,
    loading,
    error,
    clearData,
    resetData,
    isLoadingMore,
    page,
    hasMore,
  };
};
