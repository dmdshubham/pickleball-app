import NoCourtIcon from '@assets/images/court/noCourt';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, FontWeight } from '@constants/common';
import { rf } from '@utils/commonUtils';
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createStyle } from './styles';
import { useTheme } from '@react-navigation/native';
import { SliderValues } from '@enums/ENUM';

interface NoCortsDataProps {
  title?: string;
  noCourtsMode?: boolean;
  miles?: number;
  onChangeFilters?: () => void;
}

const EmptyCourt = ({
  title = 'Labels.exploreScreen.EmptyCourt',
  noCourtsMode = false,
  onChangeFilters,
}: NoCortsDataProps) => {
  const theme = useTheme();
  const styles = createStyle(theme);
  return (
    <View style={styles.container}>
      <NoCourtIcon />
      {noCourtsMode ? (
        <View style={styles.subContainer}>
          <Text
            content={title}
            style={styles.textStyle}
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontSmall4)}
            color={theme.colors.text}
          />
          <TouchableOpacity onPress={onChangeFilters}>
            <Text
              content={'Labels.addCourt.changeFilters'}
              style={styles.textStyle2}
              fontFamily={Fonts.sfProRegular}
              fontSize={rf(FontSizes.fontSmall4)}
              fontWeight={FontWeight.medium}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <Text
          content={title}
          style={styles.textStyle}
          fontFamily={Fonts.sfProRegular}
          fontSize={rf(FontSizes.fontSmall4)}
          color={theme.colors.text}
        />
      )}
    </View>
  );
};

export default EmptyCourt;
