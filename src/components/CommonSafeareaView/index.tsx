import { CountInt, Dimension, Spacing } from '@constants/common';
import { useSafePadding } from '@hooks/useSafePadding';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { ReactNode } from 'react';
import { View, ViewStyle } from 'react-native';

interface CommonSafeAreaViewProps {
  children: ReactNode;
  style?: ViewStyle;
  disableBottomPadding?: boolean;
}

const CommonSafeAreaView = ({
  children,
  style,
  disableBottomPadding = false,
}: CommonSafeAreaViewProps) => {
  const { theme } = useTheme();
  const { paddingBottom } = useSafePadding();

  const finalPaddingBottom = disableBottomPadding
    ? 0
    : paddingBottom > CountInt.count0
      ? paddingBottom
      : Spacing.small4;

  return (
    <View
      style={[
        {
          flex: Dimension.xxxxSmall2,
          backgroundColor: theme.colors.background,
          paddingBottom: finalPaddingBottom,
        },
      ]}>
      {children}
    </View>
  );
};

export default CommonSafeAreaView;
