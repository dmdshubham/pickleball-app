import React, { useEffect, useState } from 'react';
import { WebView } from 'react-native-webview';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color, Timeout } from '@constants/common';
import globalStyles, { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';

// const injectedDarkModeCSS = `
//   const style = document.createElement('style');
//   style.innerHTML = \`
//     body {
//       background-color: #000000 !important;
//       color: #ffffff !important;
//     }
//     * {
//       background-color: transparent !important;
//       color: #ffffff !important;
//     }
//     a {
//       color: #87cefa !important; /* optional: distinguish links */
//     }
//   \`;
//   document.head.appendChild(style);
// `;

const WebViewScreen = ({ route }) => {
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  useEffect(() => {
    if (loading) {
      setTimeout(() => {
        setLoading(false);
      }, Timeout.timeout2Sec);
    }
  }, []);

  return (
    <CommonSafeAreaView>
      <Header
        containerStyle={globalStyles.backgroundColorChineseBlack}
        title={route?.params?.title}
        goBack={() => goBack()}
      />
      <WebView
        source={{ uri: route?.params?.url }}
        style={styles.webview}
        startInLoadingState
        // injectedJavaScript={injectedDarkModeCSS}
        onLoadEnd={() => setLoading(false)}
        onError={() => setLoading(false)}
        renderLoading={() => (
          <ActivityIndicatorComponent color={Color.black} visible={loading} />
        )}
      />
    </CommonSafeAreaView>
  );
};

export default WebViewScreen;
