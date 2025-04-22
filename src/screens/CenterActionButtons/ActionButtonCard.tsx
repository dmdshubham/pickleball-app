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
      {buttonIcon}
      <Text
        content={buttonText}
        color={Color.chineseBlack}
        fontFamily={Fonts.workSansSemiBold}
        fontSize={FontSizes.fontMedium3}
        style={styles.buttonText}
      />
    </TouchableOpacity>
  )

  export default ActionButtonCard;