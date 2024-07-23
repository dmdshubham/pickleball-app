import React from 'react';
import { View, ActivityIndicator, StyleProp, ViewStyle } from 'react-native';
import { styles } from './styles';

interface props {
    size: string,
    color: string,
    style: StyleProp<ViewStyle>
}

const ActivityIndicatorComponent = ({ size, color, style }: props) => {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

export default ActivityIndicatorComponent;
