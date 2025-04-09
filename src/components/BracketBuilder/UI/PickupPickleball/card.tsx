import Text from '@components/Text';
import { Color, Fonts, FontSizes, Height } from '@constants/common';
import { rf } from '@utils/commonUtils';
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
      style={[globalStyles.cardBorder,  styles.cardContainer, style]}>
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
