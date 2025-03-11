import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { Color } from '@constants/common';

interface ProgressIndicatorProps {
  itemCount: number;
  activeIndex: number;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  itemCount,
  activeIndex,
}) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: itemCount }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.line,
            { backgroundColor: index === activeIndex ? Color.white : Color.aquaMarine1 },
          ]}
        />
      ))}
    </View>
  );
};

export default ProgressIndicator;
