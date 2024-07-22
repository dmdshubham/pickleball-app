import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { Alignment, Color, Spacing } from '@constants/common';
import Header from '@components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProp, useNavigation } from '@react-navigation/native';

const CommonWebView = ({ route }) => {
  const { params : { uri, title, rightText } } = route;
  const navigation = useNavigation<NavigationProp>();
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
          <ActivityIndicator
            color={Color.aquaMarine1}
            size="large"
            style={styles.loading}
          />
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
  },
  loading: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.center,
  },
});

export default CommonWebView;
