import React from 'react';
import { SafeAreaView } from 'react-native';
import { WebView } from 'react-native-webview';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { Color } from '@constants/common';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const WebViewScreen = ({ route }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Header title={route?.params?.title} goBack={() => goBack()} />
      <WebView
        source={{ uri: route?.params?.url }}
        style={styles.webview}
        renderLoading={() => (
          <ActivityIndicatorComponent
            size="large"
            color={Color.black}
            visible={true}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default WebViewScreen;
