import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './style';
import { CardProps } from '@screens/BracketBuilder/types';
import RightChevron from '@assets/images/rightChevron';

const Card: React.FC<CardProps> = ({ data, handlePress, style }) => {
  const { CardIcon } = data;
  return (
    <TouchableOpacity onPress={handlePress} style={[styles.cardContainer, style]}>
      <CardIcon color={Color.arcticLime} />
      <View style={styles.viewContainer}>
        <Text
          content={data.title}
          style={styles.title}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium3)}
          color={Color.white}
        />
        <Text
          content={data.description}
          fontFamily={Fonts.sfProLight}
          fontSize={rf(FontSizes.fontSmall4)}
          color={Color.white}
          style={styles.description}
        />
      </View>
      <View style={styles.iconContainer}>
        <RightChevron color={Color.white} />
      </View>
    </TouchableOpacity>
  );
};

export default Card;
