import React from 'react';
import Header from '@components/Header';
import CommonWebView from '@components/WebView';
import { SafeAreaView, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { DUPR_SUCCESS } from '@constants/screens';
import { goBack, replace } from '@utils/navUtils';

const DuprConnection = ({ route }) => {
  const {
    params: { title, rightText },
  } = route;

  const navigateToDuprSuccess = parsedData => {
    console.log(parsedData);

    replace(DUPR_SUCCESS);
  };

  return (
    <View style={globalStyles.flex1}>
      <SafeAreaView style={[globalStyles.flex1, globalStyles.marginTop24]}>
        <Header title={title} rightText={rightText} goBack={goBack} />
        <View style={globalStyles.flex1}>
          <CommonWebView navigateToDuprSuccess={navigateToDuprSuccess} />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default DuprConnection;
