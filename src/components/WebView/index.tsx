import React from 'react';
import { WebView } from 'react-native-webview';
import { styles } from './styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';
import { useDispatch } from 'react-redux';
import { setDuprData } from '@redux/reducers/duprSlice';
import { Links } from '@constants/links';

interface CommonWebviewProps {
  navigateToDuprSuccess: () => void;
  url?: string;
}

const CommonWebView = ({ navigateToDuprSuccess, url }: CommonWebviewProps) => {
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
      source={{ uri: url ? url : DUPR_URL }}
      startInLoadingState={true}
      renderLoading={() => (
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={true}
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
