import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import branch from 'react-native-branch';
import { joinGame } from '@redux/reducers/joinGameSlice';
import { AppDispatch } from '@redux/store';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { errorMessage } from '@constants/errorMessage';
import { Status } from '@enums/ENUM';
import { alertBox } from '@utils/commonUtils';
import { GameInviteLink } from '../../data/DummyDataList';
import { changeApiGameObj } from '../../models/gameModel';

export const useInviteGameLink = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();

  const handleBranchLink = async (params: any) => {
    const url = GameInviteLink;
    const nonBranchLink = '+non_branch_link';
    if (params && params[nonBranchLink]) {
      const isJoinGameLink = params[nonBranchLink].toString().includes(url);
      if (isJoinGameLink) {
        const gameJoinCode = params[nonBranchLink].toString().replace(url, '');
        dispatch(joinGame(gameJoinCode)).then(response => {
          if (response?.meta?.requestStatus === Status.FULLFILLED) {
            navigate(screens.GAME_INFO, {
              gameDetails: changeApiGameObj(response?.payload?.response),
            });
          } else if (response?.payload?.status === Status.STATUS409) {
            alertBox({
              title: t('Alert.joinGameError'),
              message: t('Alert.memberAlreadyExists'),
            });
          }
        });
      } else {
        console.log(errorMessage.NO_BRANCH_DEEP_LINK_CLICKED);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = branch.subscribe(({ error, params }) => {
      if (error) {
        console.error(errorMessage.ERROR_FROM_BRANCH, error);
        return;
      }
      handleBranchLink(params);
    });
    const checkInitialBranchLink = async () => {
      const initialParams = await branch.getLatestReferringParams();
      if (initialParams) {
        handleBranchLink(initialParams);
      }
    };
    checkInitialBranchLink();
    return () => {
      unsubscribe();
    };
  }, []);
};
