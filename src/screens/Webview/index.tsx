import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native';
import { WebView } from 'react-native-webview';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color, Timeout } from '@constants/common';

const WebViewScreen = ({ route }) => {
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    if(loading){
      setTimeout(() => {
        setLoading(false)
      }, Timeout.timeout2Sec);
    }
  },[])
  return (
    <SafeAreaView style={styles.container}>
      <Header title={route?.params?.title} goBack={() => goBack()} />
      <WebView
        source={{ uri: route?.params?.url }}
        style={styles.webview}
        startInLoadingState
        onLoadEnd={() => setLoading(false)}
        onError={() => setLoading(false)}
        renderLoading={() => (
          <ActivityIndicatorComponent color={Color.black} visible={loading} />
        )}
      />
    </SafeAreaView>
  );
};

export default WebViewScreen;
