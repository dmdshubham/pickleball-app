import { useDispatch, useSelector } from 'react-redux';
import { joinGame, resetjoinGameData } from '@redux/reducers/joinGameSlice';
import { AppDispatch, RootState } from '@redux/store';
import { errorMessage } from '@constants/errorMessage';
import { ShowGlobalToast } from '@utils/toastProvider';
import { ToastEnumType } from '@constants/common';
import { useEffect } from 'react';

export const useJoinGame = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, joinGameData, gameJoiningCode } = useSelector(
    (state: RootState) => state.reducer.joinGame,
  );

  useEffect(() => {
    if (joinGameData) {
      dispatch(resetjoinGameData());
    }
  }, [joinGameData]);

  const joinGameWithCode = (joiningCode: string) => {
    if(joiningCode){
      dispatch(joinGame(joiningCode));
    }
    else{
      ShowGlobalToast(errorMessage.NO_JOINING_CODE, ToastEnumType.error)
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
