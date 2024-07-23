import React from 'react';
import { WebView } from 'react-native-webview';
import Header from '@components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';

const CommonWebView = ({ route }) => {
  const { params : { uri, title, rightText } } = route;
  const navigation = useNavigation();
  const goBack = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.container}>
      <Header title={title} rightText={rightText} goBack={goBack} />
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
    </SafeAreaView>
  );
};

export default CommonWebView;
