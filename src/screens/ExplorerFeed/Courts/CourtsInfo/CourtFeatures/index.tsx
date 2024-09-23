import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import { AmenitiesListProps } from '../../types';
import { styles } from './styles';

const CourtFeatures = ({item}: AmenitiesListProps) => {
  return (
    <View style={styles.listItem}>
      <View style={styles.amenitiesListIconContainer}>{item.icon}</View>
      <Text content={item.title} style={styles.itemText} />
    </View>
  );
};

export default CourtFeatures;
