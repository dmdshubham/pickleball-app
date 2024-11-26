import { useDispatch, useSelector } from 'react-redux';
import { joinGame } from '@redux/reducers/joinGameSlice';
import { AppDispatch, RootState } from '@redux/store';
import { Alert } from 'react-native';
import { errorMessage } from '@constants/errorMessage';

export const useJoinGame = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, joinGameData, gameJoiningCode } = useSelector(
    (state: RootState) => state.reducer.joinGame,
  );

  const joinGameWithCode = (joiningCode: string) => {
    if(joiningCode){
      dispatch(joinGame(joiningCode));
    }
    else{
      Alert.alert(errorMessage.NO_JOINING_CODE)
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
