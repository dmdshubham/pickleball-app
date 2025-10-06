import Text from '@components/Text';
import { Color, CountInt, Height, Timeout, Width } from '@constants/common';
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import PluCircleIcon from '@assets/images/plusCircleIcon';
import { useTheme } from '@styles/theme/ThemeProvider';
import { navigate } from '@utils/navUtils';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { isGuestUser } from '@utils/authRoles';
import * as screens from '../../../../constants/screens';
import { Labels } from '@constants/labels';

const ConnectWithFriends = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const isGuestLogin = isGuestUser();

  const createNewGame = () => {
    if(isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
    navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.FindNewFriends,
          });
        }, Timeout.timeout0);
  };

  return (
    <TouchableOpacity onPress={createNewGame} style={styles.container}>
      <View style={styles.textContainer}>
        <Text content={'Labels.common.connectWithFriends'} style={styles.title} />
        <Text
          content={'Labels.common.funWithFriends'}
          style={styles.subtitle}
        />
      </View>
      <View style={styles.iconContainer}>
        <PluCircleIcon
          height={Height.height28}
          width={Width.width28}
          color={Color.purpleLogo}
        />
      </View>
    </TouchableOpacity>
  );
};

export default ConnectWithFriends;
