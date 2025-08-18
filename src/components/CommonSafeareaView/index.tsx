import React, { ReactNode } from 'react';
import { StatusBar, View, ViewStyle } from 'react-native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { isAndroid } from '@constants/platform';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CountInt, Dimension, Spacing } from '@constants/common';

interface CommonSafeAreaViewProps {
  children: ReactNode;
  style?: ViewStyle;
}

const CommonSafeAreaView = ({ children, style }: CommonSafeAreaViewProps) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const paddingTop = isAndroid
    ? insets.top > CountInt.count0
      ? insets.top
      : Spacing.medium4
    : insets.top;

  const paddingBottom = insets.bottom > CountInt.count0 ? insets.bottom : Spacing.small4;

  return (
    <View style={{flex: Dimension.xxxxSmall2, backgroundColor: theme.colors.background}}>
      {children}
    </View>
  );
};

export default CommonSafeAreaView;
