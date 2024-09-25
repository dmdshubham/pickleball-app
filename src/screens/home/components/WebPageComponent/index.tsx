import Header from '@components/Header';
import CommonWebView from '@components/WebView';
import globalStyles from '@styles/globalStyles';
import { WebPageComponentProps } from '@types/common';
import { View } from 'react-native';

const WebPageComponent = ({ title, goBack, url }: WebPageComponentProps) => {
  return (
    <View style={globalStyles.flex1}>
      <Header title={title} goBack={goBack} />
      <View style={globalStyles.flex1}>
        <CommonWebView url={url} />
      </View>
    </View>
  );
};

export default WebPageComponent;
