import Text from '@components/Text';
import { Color, CountInt, Height, Width } from '@constants/common';
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import PluCircleIcon from '@assets/images/plusCircleIcon';
import { useTheme } from '@styles/theme/ThemeProvider';
import { navigate } from '@utils/navUtils';
import { SCRAMBLE_BASIC_INFO } from '@constants/screens';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { isGuestUser } from '@utils/authRoles';

const CreateNewGameView = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const isGuestLogin = isGuestUser();

  const createNewGame = () => {
    if(isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
    navigate(SCRAMBLE_BASIC_INFO, {
      isEdit: false,
      gameFormatId: '',
      routeFrom: '',
      bracket_format_id: CountInt.count4,
    });
  };

  return (
    <TouchableOpacity onPress={createNewGame} style={styles.container}>
      <View style={styles.textContainer}>
        <Text content={'Labels.common.createNewGame'} style={styles.title} />
        <Text
          content={'Labels.common.getReadyForMatch'}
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

export default CreateNewGameView;
