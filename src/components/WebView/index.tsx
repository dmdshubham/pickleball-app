import React from 'react';
import { WebView } from 'react-native-webview';
import { styles } from './styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';
import { useDispatch } from 'react-redux';
import { setDuprData } from '@redux/reducers/duprSlice';
import { Links } from '@constants/links';

interface CommonWebviewProps {
  navigateToDuprSuccess: () => void
}

const CommonWebView = ({navigateToDuprSuccess}: CommonWebviewProps) => {
  const dispatch = useDispatch();

  const DUPR_URL = Links.Dupr_Web_Login;
  // Handler for receiving messages from WebView
  const onMessage = async event => {
    const { data } = event.nativeEvent;
    try {
      const parsedData = JSON.parse(data);
      navigateToDuprSuccess();
      dispatch(setDuprData(parsedData));
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <WebView
      source={{ uri: DUPR_URL }}
      startInLoadingState={true}
      renderLoading={() => (
        <ActivityIndicatorComponent
          color={Color.aquaMarine1}
          size="large"
          style={styles.loading}
        />
      )}
      javaScriptEnabled={true}
      onMessage={onMessage} // this will listen for messages from WebView
      injectedJavaScript={`
        window.addEventListener('message', (event) => {
          if (event.data) {
            window.ReactNativeWebView.postMessage(JSON.stringify(event.data));
          }
        });
      `}
    />
  );
};

export default CommonWebView;
