import { Height } from '@constants/common';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';

interface BottomViewProps {
    children?: React.ReactNode,
    height?: number
}

const BottomView = ({ children, height = Height.height220 }: BottomViewProps) => {
  return (
    <View style={[styles.container, { height: height }]}>
      {children}
    </View>
  );
};

export default BottomView;
