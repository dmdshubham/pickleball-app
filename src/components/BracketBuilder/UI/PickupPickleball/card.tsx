import Text from '@components/Text';
import { Fonts, FontSizes, Height } from '@constants/common';
import React from 'react';
import { View } from 'react-native';
import { createStyle } from './style';
import { CardProps } from '@screens/BracketBuilder/types';
import RightChevron from '@assets/images/rightChevron';
import TouchableOpacity from '@components/Touchable';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const Card: React.FC<CardProps> = ({ data, handlePress, style }) => {
  const { CardIcon } = data;
  const { theme } = useTheme();
  const styles = createStyle(theme);
  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[globalStyles.cardBorder, styles.cardContainer, style]}>
      {CardIcon ? (
        <CardIcon
          color={theme.colors.primary}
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
          color={theme.colors.text}
        />
        <Text
          content={data.description}
          fontFamily={Fonts.interRegular}
          fontSize={FontSizes.fontSmall4}
          color={theme.colors.text}
          style={styles.description}
        />
      </View>
      <View style={styles.iconContainer}>
        <RightChevron color={theme.colors.text} />
      </View>
    </TouchableOpacity>
  );
};

export default Card;
