import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import { AmenitiesListProps } from '../../types';
import { styles } from './styles';
import { CheckMarkLime } from '@assets/images';

const CourtAmenities = ({ item }: AmenitiesListProps) => {
  return (
    <View style={styles.amenitiesData}>
      <CheckMarkLime />
      <Text content={item} style={styles.amenitiesContent} />
    </View>
  );
};

export default CourtAmenities;
