import React from 'react';
import { WebView } from 'react-native-webview';
import { styles } from './styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';

const CommonWebView = ({ source }) => {
  const uri = source?.uri;
  return (
    <WebView
      source={{ uri }}
      startInLoadingState={true}
      renderLoading={() => (
        <ActivityIndicatorComponent
          color={Color.aquaMarine1}
          size="large"
          style={styles.loading}
        />
      )}
    />
  );
};

export default CommonWebView;
