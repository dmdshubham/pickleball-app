import React from 'react';
import { Image, View } from 'react-native';
import Text from '@components/Text';
import { NetLinesProps } from '../../types';
import { createStyles, styles } from './style';
import { ResizeMode } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';

const CourtNetLines = ({ item }: NetLinesProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.listItem}>
      <Image
        source={{ uri: item?.icon_url }}
        style={styles.surfaceListIcon}
        resizeMode={ResizeMode.contain}
      />
      <Text
        content={item?.name}
        style={styles.itemText}
        color={theme.colors.text}
      />
    </View>
  );
};

export default CourtNetLines;
