import NoCourtIcon from '@assets/images/court/noCourt';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';

interface NoCortsDataProps {
  title?: string;
}

const EmptyCourt = ({
  title = 'Labels.exploreScreen.EmptyCourt',
}: NoCortsDataProps) => {
  return (
    <View style={styles.container}>
      <NoCourtIcon />
      <Text
        content={title}
        style={styles.textStyle}
        fontFamily={Fonts.sfProLight}
        fontSize={rf(FontSizes.fontMedium1)}
        color={Color.lightGrey}
      />
    </View>
  );
};

export default EmptyCourt;
