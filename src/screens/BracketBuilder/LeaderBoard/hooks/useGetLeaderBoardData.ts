import { useDispatch, useSelector } from 'react-redux';
import { getLeaderBoardData } from '../reducers/getLeaderBoardSlice';

export const useGetLeaderBoardData = () => {
  const dispatch = useDispatch();
  const { status, loading, error, leaderBoardData } = useSelector(
    state => state?.reducer?.getLeaderBoardDataSlice,
  );

  const getLeaderBoard = (poolId: String) => {
    dispatch(getLeaderBoardData(poolId));
  };

  return {
    status,
    loading,
    error,
    getLeaderBoard,
    leaderBoardData,
  };
};
