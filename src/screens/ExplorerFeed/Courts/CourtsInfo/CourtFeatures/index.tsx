import React from 'react';
import { Image, View } from 'react-native';
import Text from '@components/Text';
import { SurfaceAndFeatureProps } from '../../types';
import { createStyles, styles } from './styles';
import { ResizeMode } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';

const CourtFeatures = ({ item }: SurfaceAndFeatureProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.listItem}>
      <Image
        source={{ uri: item?.icon_url }}
        style={styles.surfaceListIcon}
        resizeMode={ResizeMode.contain}
        tintColor={theme.colors.primary}
      />
      <Text
        content={item?.TypeOfSurface}
        style={styles.itemText}
        color={theme.colors.text}
      />
    </View>
  );
};

export default CourtFeatures;
