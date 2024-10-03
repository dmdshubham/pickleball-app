import React from 'react';
import { SafeAreaView } from 'react-native';
import { WebView } from 'react-native-webview';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';

const WebViewScreen = ({ route }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Header title={route?.params?.title} goBack={() => goBack()} />
      <WebView
        source={{ uri: route?.params?.url }}
        style={styles.webview}
        startInLoadingState
        renderLoading={() => (
          <ActivityIndicatorComponent color={Color.black} visible={true} />
        )}
      />
    </SafeAreaView>
  );
};

export default WebViewScreen;
