import { useDispatch, useSelector } from 'react-redux';
import {
  clearleaderBoardData,
  getLeaderBoardData,
} from '../reducers/getLeaderBoardSlice';

export const useGetLeaderBoardData = () => {
  const dispatch = useDispatch();
  const { status, loading, error, leaderBoardData } = useSelector(
    state => state?.reducer?.getLeaderBoardDataSlice,
  );

  const getLeaderBoard = (gameDayId: String) => {
    dispatch(getLeaderBoardData(gameDayId));
  };

  const clearLeaderBoard = () => {
    dispatch(clearleaderBoardData());
  };

  return {
    status,
    loading,
    error,
    getLeaderBoard,
    leaderBoardData,
    clearLeaderBoard,
  };
};
