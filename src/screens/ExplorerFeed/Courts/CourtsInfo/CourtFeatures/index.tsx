import React from 'react';
import { Image, View } from 'react-native';
import Text from '@components/Text';
import { SurfaceAndFeatureProps } from '../../types';
import { styles } from './styles';
import { ResizeMode } from '@constants/common';

const CourtFeatures = ({ item }: SurfaceAndFeatureProps) => {
  return (
    <View style={styles.listItem}>
      <Image
        source={{ uri: item?.icon_url }}
        style={styles.surfaceListIcon}
        resizeMode={ResizeMode.contain}
      />
      <Text
        content={item?.court_type + ' ' + item?.TypeOfSurface}
        style={styles.itemText}
      />
    </View>
  );
};

export default CourtFeatures;
