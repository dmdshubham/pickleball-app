import { useDispatch, useSelector } from 'react-redux';
import { joinGame } from '@redux/reducers/joinGameSlice';

export const useJoinGame = () => {
  const dispatch = useDispatch();

  const { loading, error, joinGameData, gameJoiningCode } = useSelector(
    state => state.reducer.joinGame,
  );

  const joinGameWithCode = (joiningCode: string) => {
    dispatch(joinGame(joiningCode));
  };

  return { gameJoiningCode, joinGameData, loading, error, joinGameWithCode };
};
