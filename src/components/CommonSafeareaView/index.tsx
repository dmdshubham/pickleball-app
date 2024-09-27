import globalStyles from '@styles/globalStyles';
import React from 'react';
import { SafeAreaView } from 'react-native';

const CommonSafeAreaView = ({ children }) => {
  return (
    <>
      <SafeAreaView style={globalStyles.safeareaViewStyle}>
        {children}
      </SafeAreaView>
    </>
  );
};

export default CommonSafeAreaView;
