import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { createStyles } from './styles';
import { Fonts, FontSizes } from '@constants/common';
import { ActionButtonPros } from './types';
import { useTheme } from '@styles/theme/ThemeProvider';

const ActionButtonCard = ({
  buttonText,
  buttonIcon,
  onButtonPress,
}: ActionButtonPros) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <TouchableOpacity style={styles.buttonContainer} onPress={onButtonPress}>
      <View style={styles.iconWrapper}>{buttonIcon}</View>
      <Text
        content={buttonText}
        color={theme.colors.buttonText}
        fontFamily={Fonts.workSansSemiBold}
        fontSize={FontSizes.fontMedium3}
        style={styles.buttonText}
      />
    </TouchableOpacity>
  );
};

export default ActionButtonCard;