import { useDispatch, useSelector } from 'react-redux';
import { joinGame } from '@redux/reducers/joinGameSlice';
import branch from 'react-native-branch';
import { AppDispatch, RootState } from '@redux/store';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { changeApiGameObj } from '../../models/gameModel';
import { alertBox } from '@utils/commonUtils';
import { GameInviteLink } from '../../data/DummyDataList';
import { Status } from '@enums/ENUM';
import { useTranslation } from 'react-i18next';
import { errorMessage } from '@constants/errorMessage';

export const useJoinGame = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();

  const { loading, error, joinGameData, gameJoiningCode } = useSelector(
    (state: RootState) => state.reducer.joinGame,
  );

  const joinGameWithCode = (joiningCode: string) => {
    dispatch(joinGame(joiningCode));
  };
  const joinGameByCode = branch.subscribe(({ error, params }) => {
    const url = GameInviteLink;
    const nonBranchLink = '+non_branch_link';
    if (error) {
      console.error(errorMessage.ERROR_FROM_BRANCH, error);
      return;
    }
    if (params && params[nonBranchLink]) {
      const isJoinGameLink = params[nonBranchLink].toString().includes(url);
      if (isJoinGameLink) {
        const gameJoinCode = params[nonBranchLink].toString().replace(url, '');
        dispatch(joinGame(gameJoinCode))
          .then(response => {
            if (response?.meta?.requestStatus === Status.FULLFILLED) {
              navigate(screens.GAME_INFO, {
                gameDetails: changeApiGameObj(response?.payload?.response),
              });
            } else {
              if (response?.payload?.status === Status.STATUS409) {
                alertBox({
                  title: t('Alert.joinGameError'),
                  message: t('Alert.memberAlreadyExists'),
                });
              }
            }
          })
          .catch(() => {});
      } else {
        console.log(errorMessage.NO_BRANCH_DEEP_LINK_CLICKED);
      }
    }
  });

  return {
    gameJoiningCode,
    joinGameData,
    loading,
    error,
    joinGameWithCode,
    joinGameByCode,
  };
};
