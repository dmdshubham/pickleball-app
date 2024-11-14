import { useDispatch, useSelector } from 'react-redux';
import { joinGame } from '@redux/reducers/joinGameSlice';
import { AppDispatch, RootState } from '@redux/store';

export const useJoinGame = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, joinGameData, gameJoiningCode } = useSelector(
    (state: RootState) => state.reducer.joinGame,
  );

  const joinGameWithCode = (joiningCode: string) => {
    if(joiningCode){
      dispatch(joinGame(joiningCode));
    }
  };

  return {
    gameJoiningCode,
    joinGameData,
    loading,
    error,
    joinGameWithCode,
  };
};
