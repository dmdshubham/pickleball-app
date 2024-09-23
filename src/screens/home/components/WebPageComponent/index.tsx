import Header from '@components/Header';
import CommonWebView from '@components/WebView';
import globalStyles from '@styles/globalStyles';
import { WebPageComponentProps } from '@types/common';
import { SafeAreaView, View } from 'react-native';

const WebPageComponent = ({ title, goBack, url }: WebPageComponentProps) => {
  return (
    <SafeAreaView style={globalStyles.flex1}>
      <Header title={title} goBack={goBack} />
      <View style={globalStyles.flex1}>
        <CommonWebView url={url} />
      </View>
    </SafeAreaView>
  );
};

export default WebPageComponent;
