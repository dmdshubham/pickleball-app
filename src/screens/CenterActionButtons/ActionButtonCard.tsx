import React from 'react';
import { TouchableOpacity, View   } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import { Color, Fonts, FontSizes } from '@constants/common';
import { ActionButtonPros } from './types';

const ActionButtonCard = ({buttonText, buttonIcon, onButtonPress} : ActionButtonPros) => (
    <TouchableOpacity
      style={styles.buttonContainer}
      onPress={onButtonPress}
    >
      <View>{buttonIcon}</View>
      <Text
        content={buttonText}
        color={Color.chineseBlack}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontLarge2}
        style={styles.buttonText}
      />
    </TouchableOpacity>
  )

  export default ActionButtonCard;