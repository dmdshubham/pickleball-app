import Text from '@components/Text';
import { Color, Fonts, FontSizes, Height, Spacing } from '@constants/common';
import React from 'react';
import { View } from 'react-native';
import { styles } from './style';
import { CardProps } from '@screens/BracketBuilder/types';
import RightChevron from '@assets/images/rightChevron';
import TouchableOpacity from '@components/Touchable';
import globalStyles from '@styles/globalStyles';

const Card: React.FC<CardProps> = ({ data, handlePress, style }) => {
  const { CardIcon } = data;
  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[globalStyles.cardBorder, styles.cardContainer, style]}>
      {CardIcon ? (
        <CardIcon
          color={Color.arcticLime}
          height={Height.height30}
          width={Height.height30}
        />
      ) : null}
      <View style={styles.viewContainer}>
        <Text
          content={data.title}
          style={styles.title}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium3}
          lineHeight={Spacing.large3}
          color={Color.white}
        />
        <Text
          content={data.description}
          fontFamily={Fonts.interRegular}
          fontSize={FontSizes.fontSmall4}
          lineHeight={Spacing.large2}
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
