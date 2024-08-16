import React from 'react';
import Header from '@components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import CommonWebView from '@components/WebView';
import { View } from 'react-native';
import globalStyles from '@styles/globalStyles';

const DuprConnection = ({ route }) => {
  const {
    params: { uri, title, rightText },
  } = route;
  const navigation = useNavigation();

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={globalStyles.flex1}>
      <Header title={title} rightText={rightText} goBack={goBack} />
      <View style={globalStyles.flex1}>
        <CommonWebView source={{ uri }} />
      </View>
    </SafeAreaView>
  );
};

export default DuprConnection;
