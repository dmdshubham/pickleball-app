import ArrowCircleAngleRight from '@assets/images/arrowCircleAngleRight';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './style';
import { CardProps } from '@screens/BracketBuilder/types';

const Card: React.FC<CardProps> = ({ data, handlePress, style }) => {
  return (
    <TouchableOpacity onPress={handlePress} style={[styles.cardContainer, style]}>
      <View style={styles.viewContainer}>
        <Text
          content={data.title}
          style={styles.title}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium5)}
          color={Color.white}
        />
        <Text
          content={data.description}
          fontFamily={Fonts.sfProLight}
          fontSize={rf(FontSizes.fontSmall2)}
          color={Color.white}
          style={styles.description}
        />
      </View>
      <View style={styles.iconContainer}>
        <ArrowCircleAngleRight />
      </View>
    </TouchableOpacity>
  );
};

export default Card;
