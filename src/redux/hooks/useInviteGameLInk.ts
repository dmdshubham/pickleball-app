import { useEffect } from 'react';
import { Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { joinGame } from '@redux/reducers/joinGameSlice';
import { AppDispatch } from '@redux/store';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { errorMessage } from '@constants/errorMessage';
import { Status } from '@enums/ENUM';
import { alertBox } from '@utils/commonUtils';
import { changeApiGameObj } from '../../models/gameModel';
import { GameInviteLink } from '../../data/DummyDataList';

export const useInviteGameLink = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();

  const handleDeepLink = (url: string) => {
    if (url && url.startsWith(GameInviteLink)) {
      const gameJoinCode = url.replace(GameInviteLink, '');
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
      console.log(errorMessage.NO_DEEP_LINK_CLICKED);
    }
  };

  useEffect(() => {
    const handleInitialLink = async () => {
      try {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl) {
          handleDeepLink(initialUrl);
        }
      } catch (error) {}
    };
    const handleLinkEvent = (event: { url: string }) => {
      handleDeepLink(event.url);
    };
    handleInitialLink();
    const subscription = Linking.addEventListener('url', handleLinkEvent);
    return () => {
      subscription.remove();
    };
  }, []);
};
