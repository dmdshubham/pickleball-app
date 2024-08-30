import React from 'react';
import Header from '@components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import CommonWebView from '@components/WebView';
import { View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { DUPR_SUCCESS } from '@constants/screens';

const DuprConnection = ({ route }) => {
  const {
    params: { title, rightText },
  } = route;
  const navigation = useNavigation();

  const goBack = () => {
    navigation.goBack();
  };

  const navigateToDuprSuccess = () => {
    navigation.navigate(DUPR_SUCCESS);
  };

  return (
    <SafeAreaView style={globalStyles.flex1}>
      <Header title={title} rightText={rightText} goBack={goBack} />
      <View style={globalStyles.flex1}>
        <CommonWebView navigateToDuprSuccess={navigateToDuprSuccess} />
      </View>
    </SafeAreaView>
  );
};

export default DuprConnection;
