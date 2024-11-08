import React from 'react';
import { Image, View } from 'react-native';
import Text from '@components/Text';
import { NetLinesProps } from '../../types';
import { styles } from './style';

const CourtNetLines = ({ item }: NetLinesProps) => {
  return (
    <View style={styles.listItem}>
      <Image source={{ uri: item?.icon_url }} style={styles.surfaceListIcon} />
      <Text content={item?.name} style={styles.itemText} />
    </View>
  );
};

export default CourtNetLines;
