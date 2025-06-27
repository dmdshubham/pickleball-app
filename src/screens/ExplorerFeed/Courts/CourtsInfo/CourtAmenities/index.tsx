import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import { AmenitiesListProps } from '../../types';
import { styles } from './styles';
import { CheckMarkLime } from '@assets/images';
import { Color } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';

const CourtAmenities = ({ item }: AmenitiesListProps) => {
  const { theme } = useTheme();
  return (
    <View style={styles.amenitiesData}>
      <CheckMarkLime strokColor={theme.colors.primary} />
      <Text
        content={item?.Name || item?.name}
        style={styles.amenitiesContent}
      />
    </View>
  );
};

export default CourtAmenities;
