import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import React from 'react';
import { View } from 'react-native';
import { CardProps } from '@screens/BracketBuilder/types';
import { styles } from './style';
import { RightAngleIcon } from '@assets/images';

import TouchableOpacity from '@components/Touchable';

const ScheduleGameCard: React.FC<CardProps> = ({ data, handlePress }) => {
  return (
    <TouchableOpacity
      onPress={() => handlePress(data.title, data?.id)}
      style={styles.cardContainer}>
      <View style={styles.viewContainer}>
        <Text
          content={data.title}
          style={styles.title}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium5)}
          color={Color.chineseBlack}
        />
        <Text
          content={data.description}
          fontFamily={Fonts.sfProLight}
          fontSize={rf(FontSizes.fontSmall2)}
          color={Color.chineseBlack}
          style={styles.description}
        />
      </View>
      <View style={styles.iconContainer}>
        <RightAngleIcon />
      </View>
    </TouchableOpacity>
  );
};

export default ScheduleGameCard;
