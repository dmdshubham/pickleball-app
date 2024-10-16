import React, { ReactNode } from 'react';
import { SafeAreaView, ViewStyle } from 'react-native';
import globalStyles from '@styles/globalStyles';
interface CommonSafeAreaViewProps {
  children: ReactNode;
  style?: ViewStyle;
}

const CommonSafeAreaView = ({ children, style }: CommonSafeAreaViewProps) => {
  return (
    <>
      <SafeAreaView style={[globalStyles.safeareaViewStyle, style]}>
        {children}
      </SafeAreaView>
    </>
  );
};

export default CommonSafeAreaView;
