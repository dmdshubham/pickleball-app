import Button from '@components/Button';
import Text from '@components/Text';
import { Color, CountInt, Height, Width } from '@constants/common';
import React from 'react';
import { View, Text as RNText, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import PluCircleIcon from '@assets/images/plusCircleIcon';
import { useTheme } from '@styles/theme/ThemeProvider';
import { navigate } from '@utils/navUtils';
import { GAME_TIER, SCRAMBLE_BASIC_INFO } from '@constants/screens';

const CreateNewGameView = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const createNewGame = () => {
    navigate(SCRAMBLE_BASIC_INFO, {
      isEdit: false,
      gameFormatId: '',
      routeFrom: '',
      bracket_format_id: CountInt.count4,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text content={'Labels.common.createNewGame'} style={styles.title} />
        <Text
          content={'Labels.common.getReadyForMatch'}
          style={styles.subtitle}
        />
      </View>
      <TouchableOpacity
        onPress={() => createNewGame()}
        style={styles.iconContainer}>
        <PluCircleIcon
          height={Height.height28}
          width={Width.width28}
          color={Color.purpleLogo}
        />
      </TouchableOpacity>
    </View>
  );
};

export default CreateNewGameView;
