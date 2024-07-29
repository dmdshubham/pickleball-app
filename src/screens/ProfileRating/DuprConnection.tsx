import React from 'react';
import Header from '@components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import CommonWebView from '@components/WebView';

const DuprConnection = ({ route }) => {
  const { params : { uri, title, rightText } } = route;
  console.log(uri);
  
  const navigation = useNavigation();
  const goBack = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView>
      <Header title={title} rightText={rightText} goBack={goBack} />
      <CommonWebView
        source={{ uri }}
      />
    </SafeAreaView>
  );
};

export default DuprConnection;
