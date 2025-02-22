import React, { ReactNode } from 'react';
import { SafeAreaView, ViewStyle } from 'react-native';
import globalStyles, { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
interface CommonSafeAreaViewProps {
  children: ReactNode;
  style?: ViewStyle;
}

const CommonSafeAreaView = ({ children, style }: CommonSafeAreaViewProps) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  return (
    <>
      <SafeAreaView style={[globalStyles.safeareaViewStyle, style]}>
        {children}
      </SafeAreaView>
    </>
  );
};

export default CommonSafeAreaView;
