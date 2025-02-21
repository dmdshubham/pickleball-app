import { Height } from '@constants/common';
import React from 'react';
import { View } from 'react-native';
import { createStyles, styles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface BottomViewProps {
  children?: React.ReactNode;
  height?: number;
}

const BottomView = ({
  children,
  height = Height.height220,
}: BottomViewProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return <View style={[styles.container, { height: height }]}>{children}</View>;
};

export default BottomView;
